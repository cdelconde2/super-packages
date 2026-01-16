/**
 * Initial migration - Creates the local sync database schema
 */
export const migration001 = `
-- Entities table (mirrors server schema with sync metadata)
CREATE TABLE IF NOT EXISTS entities (
  id TEXT PRIMARY KEY,
  schema_key TEXT NOT NULL,
  name TEXT NOT NULL,
  status TEXT,
  owner_id TEXT,
  data TEXT NOT NULL DEFAULT '{}',
  tags TEXT,
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  
  -- Sync metadata (local only)
  _server_version INTEGER,
  _local_version INTEGER NOT NULL DEFAULT 0,
  _crdt_state BLOB,
  _sync_status TEXT NOT NULL DEFAULT 'synced',
  _last_synced_at TEXT
);

-- Entity schemas (cached from server)
CREATE TABLE IF NOT EXISTS entity_schemas (
  id TEXT PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT,
  is_system INTEGER DEFAULT 0,
  fields_schema TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  _last_synced_at TEXT
);

-- Mutation queue (offline operations pending sync)
CREATE TABLE IF NOT EXISTS mutation_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_id TEXT NOT NULL,
  schema_key TEXT NOT NULL,
  operation TEXT NOT NULL,
  changes TEXT NOT NULL,
  crdt_update BLOB,
  timestamp TEXT NOT NULL,
  retry_count INTEGER DEFAULT 0,
  last_error TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Sync state (tracks sync cursors, timestamps, etc.)
CREATE TABLE IF NOT EXISTS sync_state (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Sync metadata (org/user info for this database)
CREATE TABLE IF NOT EXISTS _sync_metadata (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Conflicts (for manual resolution)
CREATE TABLE IF NOT EXISTS conflicts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_id TEXT NOT NULL,
  local_state TEXT NOT NULL,
  server_state TEXT NOT NULL,
  conflict_fields TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  resolved INTEGER DEFAULT 0,
  resolution TEXT
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_entities_schema_key ON entities(schema_key);
CREATE INDEX IF NOT EXISTS idx_entities_sync_status ON entities(_sync_status);
CREATE INDEX IF NOT EXISTS idx_entities_updated_at ON entities(updated_at);
CREATE INDEX IF NOT EXISTS idx_mutation_queue_created ON mutation_queue(created_at);
CREATE INDEX IF NOT EXISTS idx_conflicts_entity_id ON conflicts(entity_id);
CREATE INDEX IF NOT EXISTS idx_conflicts_resolved ON conflicts(resolved);
`;
export const MIGRATION_VERSION = 1;
//# sourceMappingURL=001_initial.js.map