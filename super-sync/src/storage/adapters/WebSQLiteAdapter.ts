/**
 * WebSQLiteAdapter - SQLite adapter for web browsers using sql.js with OPFS persistence
 * 
 * This adapter is the last priority, for limited web offline scenarios.
 * Uses sql.js (SQLite compiled to WebAssembly) with OPFS for persistence.
 */

import type { StorageAdapter, Platform } from '../../types/adapter'

// Type definitions for sql.js
interface SqlJsDatabase {
  run(sql: string, params?: unknown[]): void
  exec(sql: string): QueryExecResult[]
  prepare(sql: string): Statement
  export(): Uint8Array
  close(): void
}

interface Statement {
  bind(params?: unknown[]): boolean
  step(): boolean
  getAsObject(): Record<string, unknown>
  free(): void
}

interface QueryExecResult {
  columns: string[]
  values: unknown[][]
}

interface SqlJsStatic {
  Database: new (data?: ArrayLike<number>) => SqlJsDatabase
}

type InitSqlJs = (config: { locateFile: (file: string) => string }) => Promise<SqlJsStatic>

export class WebSQLiteAdapter implements StorageAdapter {
  private db: SqlJsDatabase | null = null
  private SQL: SqlJsStatic | null = null
  private dbName: string = 'super.db'
  private persistTimeout: ReturnType<typeof setTimeout> | null = null
  
  readonly platform: Platform = 'web'
  readonly supportsEncryption = false // Would need sqlcipher.js
  
  /**
   * Open the database
   */
  async open(dbName: string, _encryptionKey?: string): Promise<void> {
    this.dbName = dbName
    
    try {
      // Dynamic import of sql.js
      const initSqlJs = (await import('sql.js')).default as InitSqlJs
      
      this.SQL = await initSqlJs({
        locateFile: (file: string) => `https://sql.js.org/dist/${file}`
      })
      
      // Try to load existing database from OPFS
      const existingData = await this.loadFromOPFS()
      
      if (existingData) {
        this.db = new this.SQL.Database(existingData)
      } else {
        this.db = new this.SQL.Database()
      }
    } catch (error) {
      console.error('Failed to initialize sql.js:', error)
      throw new Error(
        'sql.js is not available. Make sure you have sql.js installed and are running in a browser environment.'
      )
    }
  }
  
  /**
   * Close the database
   */
  async close(): Promise<void> {
    if (this.persistTimeout) {
      clearTimeout(this.persistTimeout)
      this.persistTimeout = null
    }
    
    if (this.db) {
      // Persist before closing
      await this.persist()
      this.db.close()
      this.db = null
    }
  }
  
  /**
   * Execute a SQL statement
   */
  async execute(sql: string, params?: unknown[]): Promise<void> {
    this.ensureOpen()
    
    if (params && params.length > 0) {
      this.db!.run(sql, params)
    } else {
      this.db!.exec(sql)
    }
    
    // Schedule persist (debounced)
    this.schedulePersist()
  }
  
  /**
   * Execute a query and return results
   */
  async query<T>(sql: string, params?: unknown[]): Promise<T[]> {
    this.ensureOpen()
    
    const stmt = this.db!.prepare(sql)
    if (params) {
      stmt.bind(params)
    }
    
    const results: T[] = []
    while (stmt.step()) {
      results.push(stmt.getAsObject() as T)
    }
    stmt.free()
    
    return results
  }
  
  /**
   * Execute a function within a transaction
   */
  async transaction<T>(fn: () => Promise<T>): Promise<T> {
    this.ensureOpen()
    
    try {
      this.db!.run('BEGIN TRANSACTION')
      const result = await fn()
      this.db!.run('COMMIT')
      this.schedulePersist()
      return result
    } catch (error) {
      this.db!.run('ROLLBACK')
      throw error
    }
  }
  
  /**
   * Load database from OPFS
   */
  private async loadFromOPFS(): Promise<Uint8Array | null> {
    try {
      if (!('storage' in navigator) || !('getDirectory' in navigator.storage)) {
        console.warn('OPFS not available, using in-memory database')
        return null
      }
      
      const opfsRoot = await navigator.storage.getDirectory()
      
      try {
        const fileHandle = await opfsRoot.getFileHandle(`${this.dbName}.db`)
        const file = await fileHandle.getFile()
        const buffer = await file.arrayBuffer()
        return new Uint8Array(buffer)
      } catch {
        // File doesn't exist yet
        return null
      }
    } catch (error) {
      console.error('Error loading from OPFS:', error)
      return null
    }
  }
  
  /**
   * Persist database to OPFS
   */
  private async persist(): Promise<void> {
    if (!this.db) return
    
    try {
      if (!('storage' in navigator) || !('getDirectory' in navigator.storage)) {
        return // OPFS not available
      }
      
      const data = this.db.export()
      const opfsRoot = await navigator.storage.getDirectory()
      const fileHandle = await opfsRoot.getFileHandle(`${this.dbName}.db`, { create: true })
      const writable = await fileHandle.createWritable()
      await writable.write(data as unknown as BufferSource)
      await writable.close()
    } catch (error) {
      console.error('Error persisting to OPFS:', error)
    }
  }
  
  /**
   * Schedule a debounced persist operation
   */
  private schedulePersist(): void {
    if (this.persistTimeout) {
      clearTimeout(this.persistTimeout)
    }
    this.persistTimeout = setTimeout(() => {
      this.persist()
      this.persistTimeout = null
    }, 1000) // Debounce for 1 second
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
