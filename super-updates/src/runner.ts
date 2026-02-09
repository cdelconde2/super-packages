/**
 * UpdateRunner - Core logic for checking and applying updates
 */

import type { SupabaseClient } from '@supabase/supabase-js'
import type {
  DatabaseClient,
  CheckStatusResult,
  ApplyResult,
  UpdateDefinition,
} from './types'
import { ALL_UPDATES, getUpdateById } from './updates'

export class UpdateRunner {
  constructor(
    private db: DatabaseClient,
    private supabase: SupabaseClient
  ) {}

  /**
   * Check if an update is applied and auto-record if applied but not tracked
   */
  async checkAndRecordStatus(
    orgId: string,
    schemaName: string,
    updateId: string
  ): Promise<CheckStatusResult> {
    const update = getUpdateById(updateId)
    if (!update) {
      throw new Error(`Update ${updateId} not found`)
    }

    const isApplied = await update.checkApplied(schemaName, this.db)
    let wasAutoRecorded = false

    if (isApplied) {
      // Check if already tracked in organization_updates
      const { data: existing } = await this.supabase
        .from('organization_updates')
        .select('status')
        .eq('organization_id', orgId)
        .eq('update_id', updateId)
        .single()

      if (!existing || existing.status !== 'applied') {
        // Auto-record as applied since it's actually applied in the schema
        const { error } = await this.supabase.from('organization_updates').upsert(
          {
            organization_id: orgId,
            update_id: updateId,
            status: 'applied',
            applied_at: new Date().toISOString(),
            applied_from: 'auto',
          },
          { onConflict: 'organization_id,update_id' }
        )

        if (!error) {
          wasAutoRecorded = true
        }
      }
    }

    return { isApplied, wasAutoRecorded }
  }

  /**
   * Apply an update to a tenant schema
   * @param force - If true, re-applies the update even if already applied
   */
  async applyUpdate(
    orgId: string,
    schemaName: string,
    updateId: string,
    userId: string,
    source: 'admin' | 'web',
    force: boolean = false
  ): Promise<void> {
    const update = getUpdateById(updateId)
    if (!update) {
      throw new Error(`Update ${updateId} not found`)
    }

    // Check if already applied (unless force is true)
    if (!force) {
      const isApplied = await update.checkApplied(schemaName, this.db)
      if (isApplied) {
        // Just record/update the tracking record
        await this.supabase.from('organization_updates').upsert(
          {
            organization_id: orgId,
            update_id: updateId,
            status: 'applied',
            applied_at: new Date().toISOString(),
            applied_by: userId,
            applied_from: source,
            error_message: null,
          },
          { onConflict: 'organization_id,update_id' }
        )
        return // Already applied, skip
      }
    }

    try {
      // Apply the update to the tenant schema
      await update.apply(schemaName, this.db)

      // Record success
      await this.supabase.from('organization_updates').upsert(
        {
          organization_id: orgId,
          update_id: updateId,
          status: 'applied',
          applied_at: new Date().toISOString(),
          applied_by: userId,
          applied_from: source,
          error_message: null,
        },
        { onConflict: 'organization_id,update_id' }
      )
    } catch (error: unknown) {
      // Record failure
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      
      await this.supabase.from('organization_updates').upsert(
        {
          organization_id: orgId,
          update_id: updateId,
          status: 'failed',
          error_message: errorMessage,
        },
        { onConflict: 'organization_id,update_id' }
      )

      throw error
    }
  }

  /**
   * Apply an update to multiple organizations
   */
  async applyUpdateToMany(
    organizations: Array<{ orgId: string; schemaName: string }>,
    updateId: string,
    userId: string,
    source: 'admin' | 'web'
  ): Promise<ApplyResult[]> {
    const results: ApplyResult[] = []

    for (const org of organizations) {
      try {
        await this.applyUpdate(org.orgId, org.schemaName, updateId, userId, source)
        results.push({ organizationId: org.orgId, success: true })
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        results.push({ organizationId: org.orgId, success: false, error: errorMessage })
      }
    }

    return results
  }

  /**
   * Sync update definitions from code to the database
   * Should be called from admin to populate the updates table
   */
  async syncUpdatesToDatabase(): Promise<{ synced: number; errors: string[] }> {
    const errors: string[] = []
    let synced = 0

    for (const update of ALL_UPDATES) {
      const { error } = await this.supabase.from('updates').upsert(
        {
          id: update.id,
          name: update.name,
          description: update.description,
          version: update.version,
          category: update.category,
          is_active: true,
          release_date: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )

      if (error) {
        errors.push(`Failed to sync ${update.id}: ${error.message}`)
      } else {
        synced++
      }
    }

    return { synced, errors }
  }

  /**
   * Check all updates for an organization and return their statuses
   */
  async checkAllUpdatesForOrg(
    orgId: string,
    schemaName: string
  ): Promise<Array<{ updateId: string; isApplied: boolean; wasAutoRecorded: boolean }>> {
    const results = []

    for (const update of ALL_UPDATES) {
      const result = await this.checkAndRecordStatus(orgId, schemaName, update.id)
      results.push({
        updateId: update.id,
        ...result,
      })
    }

    return results
  }

  /**
   * Get all update definitions
   */
  static getAllUpdates(): UpdateDefinition[] {
    return ALL_UPDATES
  }

  /**
   * Get update definition by ID
   */
  static getUpdate(id: string): UpdateDefinition | undefined {
    return getUpdateById(id)
  }
}
