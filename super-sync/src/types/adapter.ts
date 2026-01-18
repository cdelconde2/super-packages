/**
 * Storage adapter types
 */

/**
 * Supported platforms
 */
export type Platform = 'web' | 'mobile' | 'desktop'

/**
 * Abstract storage adapter interface
 * Implemented by platform-specific adapters (Web, Expo, Node)
 */
export interface StorageAdapter {
  // ─────────────────────────────────────────────────────────
  // Lifecycle
  // ─────────────────────────────────────────────────────────
  
  /**
   * Open the database
   * @param dbName - Name of the database file
   * @param encryptionKey - Optional encryption key (SQLCipher)
   */
  open(dbName: string, encryptionKey?: string): Promise<void>
  
  /**
   * Close the database connection
   */
  close(): Promise<void>
  
  // ─────────────────────────────────────────────────────────
  // SQL Execution
  // ─────────────────────────────────────────────────────────
  
  /**
   * Execute a SQL statement (INSERT, UPDATE, DELETE)
   * @param sql - SQL statement
   * @param params - Query parameters
   */
  execute(sql: string, params?: unknown[]): Promise<void>
  
  /**
   * Execute a SQL query and return results
   * @param sql - SQL query
   * @param params - Query parameters
   * @returns Array of result rows
   */
  query<T>(sql: string, params?: unknown[]): Promise<T[]>
  
  // ─────────────────────────────────────────────────────────
  // Transactions
  // ─────────────────────────────────────────────────────────
  
  /**
   * Execute a function within a transaction
   * @param fn - Function to execute
   * @returns Result of the function
   */
  transaction<T>(fn: () => Promise<T>): Promise<T>
  
  // ─────────────────────────────────────────────────────────
  // Platform Info
  // ─────────────────────────────────────────────────────────
  
  /** Platform this adapter is for */
  readonly platform: Platform
  
  /** Whether this adapter supports encryption */
  readonly supportsEncryption: boolean
}

/**
 * Query options for listing entities
 */
export interface QueryOptions {
  /** Filter by status */
  status?: string
  /** Filter by parent ID (legacy - use dataFilter instead) */
  parentId?: string
  /** Filter by owner ID */
  ownerId?: string
  /** Filter by data field values (e.g., { conversation_id: '...' }) */
  dataFilter?: Record<string, string>
  /** Maximum number of results */
  limit?: number
  /** Offset for pagination */
  offset?: number
  /** Field to order by */
  orderBy?: 'created_at' | 'updated_at' | 'name'
  /** Order direction */
  orderDir?: 'asc' | 'desc'
}
