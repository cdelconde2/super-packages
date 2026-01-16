/**
 * NodeSQLiteAdapter - SQLite adapter for Node.js/Electron using better-sqlite3
 * 
 * This adapter is used for desktop apps (Electron).
 * Supports encryption via better-sqlite3-sqlcipher variant.
 */

import type { StorageAdapter, Platform } from '../../types/adapter'

// Type definitions for better-sqlite3 (avoiding direct import for build compatibility)
interface Database {
  prepare(sql: string): Statement
  exec(sql: string): void
  pragma(pragma: string): unknown
  close(): void
  transaction<T>(fn: () => T): () => T
}

interface Statement {
  run(...params: unknown[]): { changes: number; lastInsertRowid: number | bigint }
  get(...params: unknown[]): unknown
  all(...params: unknown[]): unknown[]
}

type DatabaseConstructor = new (filename: string, options?: { readonly?: boolean }) => Database

export class NodeSQLiteAdapter implements StorageAdapter {
  private db: Database | null = null
  
  readonly platform: Platform = 'desktop'
  readonly supportsEncryption = true // With better-sqlite3-sqlcipher
  
  /**
   * Open the database
   */
  async open(dbName: string, encryptionKey?: string): Promise<void> {
    try {
      // Dynamic import to avoid bundling issues
      const BetterSqlite3 = (await import('better-sqlite3')).default as unknown as DatabaseConstructor
      this.db = new BetterSqlite3(dbName)
      
      // Enable encryption if key is provided (requires better-sqlite3-sqlcipher)
      if (encryptionKey) {
        this.db.pragma(`key = '${encryptionKey}'`)
      }
      
      // Enable WAL mode for better concurrent access
      this.db.pragma('journal_mode = WAL')
      
      // Enable foreign keys
      this.db.pragma('foreign_keys = ON')
    } catch (error) {
      throw new Error(
        'better-sqlite3 is not available. Make sure you are running in a Node.js environment with better-sqlite3 installed.'
      )
    }
  }
  
  /**
   * Close the database
   */
  async close(): Promise<void> {
    if (this.db) {
      this.db.close()
      this.db = null
    }
  }
  
  /**
   * Execute a SQL statement
   */
  async execute(sql: string, params?: unknown[]): Promise<void> {
    this.ensureOpen()
    
    // Handle multiple statements (for migrations)
    if (sql.includes(';') && !params?.length) {
      this.db!.exec(sql)
    } else {
      this.db!.prepare(sql).run(...(params || []))
    }
  }
  
  /**
   * Execute a query and return results
   */
  async query<T>(sql: string, params?: unknown[]): Promise<T[]> {
    this.ensureOpen()
    return this.db!.prepare(sql).all(...(params || [])) as T[]
  }
  
  /**
   * Execute a function within a transaction
   * Note: better-sqlite3 transactions are synchronous
   */
  async transaction<T>(fn: () => Promise<T>): Promise<T> {
    this.ensureOpen()
    
    // better-sqlite3 has synchronous transactions, so we wrap differently
    const txn = this.db!.transaction(() => {
      // This is a bit awkward since better-sqlite3 expects sync
      // For async operations, we'll just use manual BEGIN/COMMIT
      return null
    })
    
    try {
      this.db!.exec('BEGIN IMMEDIATE')
      const result = await fn()
      this.db!.exec('COMMIT')
      return result
    } catch (error) {
      this.db!.exec('ROLLBACK')
      throw error
    }
  }
  
  /**
   * Ensure the database is open
   */
  private ensureOpen(): void {
    if (!this.db) {
      throw new Error('Database is not open. Call open() first.')
    }
  }
}
