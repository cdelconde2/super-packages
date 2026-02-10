// View Configuration Types

// ============================================================================
// Icon Types
// ============================================================================
export type IconName =
  | "Users"
  | "User"
  | "UserPlus"
  | "Mail"
  | "Phone"
  | "Building2"
  | "DollarSign"
  | "Calendar"
  | "Activity"
  | "FileText"
  | "CheckCircle2"
  | "Clock"
  | "AlertCircle"
  | "Video"
  | "Plus"
  | "Tag"
  | "FolderIcon"
  | "FolderOpen"
  | "FolderPlus"
  | "Send"
  | "Trash2"
  | "Settings"
  | "MoreVertical"
  | "ArrowLeft"
  | "Save"
  | "X"
  | "Check"
  | "FolderKanban"
  | "HelpCircle"
  | "Inbox"
  | "MessageSquare"
  | "Paperclip"
  | "ChevronRight"
  | "ChevronLeft"
  | "Flag"
  | "Circle"
  | "Palmtree"
  | "Target"
  | "Milestone"
  | "Plug"
  | "Globe"
  | "Key"
  | "Shield"
  | "Play"
  | "PlayCircle"
  | "Zap"
  | "Lock"
  | "Package"
  | "Download"
  | "Upload"
  | "RefreshCw"
  | "Edit"
  | "Sparkles"
  | "Palette"
  | "Type"
  | "Image"
  | "Mic"
  | "Layers"
  | "GitBranch"
  | "GitMerge"
  | "Archive"
  | "TrendingUp"
  | "BarChart3"
  | "Copy"
  | "Filter"
  | "Bug"
  | "AlertTriangle"
  | "Bot"
  | "BookOpen"
  | "Wrench"
  | "Cpu"
  | "Box"
  | "Link"
  | "Search"
  | "Database"
  | "StickyNote"
  | "Workflow"
  | "Share2"
  | "Radio"
  | "Hash"
  | "Star"
  | "Power"
  | "ArrowLeftRight"
  | "ArrowUpDown"
  | "ClipboardList"
  | "Moon"
  | "Sun"
  | "CopyPlus"
  | "ExternalLink"
  | "Eye"
  | "Receipt"
  | "ArrowUpRight"
  | "ArrowDownLeft"
  | "HandCoins"
  | "Landmark"
  | "CreditCard"
  | "Wallet"
  | "Coins"
  | "TrendingDown"
  | "Rss"

export type ColorName = "emerald" | "blue" | "slate" | "red" | "violet" | "amber" | "rose" | "sky" | "teal" | "orange" | "pink" | "purple"

// ============================================================================
// List View Types
// ============================================================================

// Column Types
export type ColumnType =
  | "text"
  | "link"
  | "avatar-name"
  | "stacked-text"
  | "status-badge"
  | "currency"
  | "date"
  | "actions"

export interface AvatarNameColumnConfig {
  avatarField: string
  avatarColor?: ColorName
  nameField: string
  subtitleField?: string
  subtitleIcon?: IconName
  showAvatar?: boolean  // Defaults to true, set to false to hide avatar
}

export interface StackedTextLine {
  field: string
  icon?: IconName
  size?: "xs" | "sm" | "base"
}

export interface StackedTextColumnConfig {
  lines: StackedTextLine[]
}

export interface StatusBadgeVariant {
  color: ColorName
  icon: IconName
  label: string
}

export interface StatusBadgeColumnConfig {
  variants: Record<string, StatusBadgeVariant>
}

export interface CurrencyColumnConfig {
  icon?: IconName
}

export interface LinkColumnConfig {
  /** Field containing the ID for the link (e.g., "projectId") */
  idField: string
  /** URL pattern with {id} placeholder (e.g., "/projects/{id}") */
  href: string
}

export type ColumnConfig = {
  id: string
  label: string
  type: ColumnType
  field?: string
  width?: string
  config?: AvatarNameColumnConfig | StackedTextColumnConfig | StatusBadgeColumnConfig | CurrencyColumnConfig | LinkColumnConfig
}

// Actions
export interface ActionConfig {
  label: string
  /** 
   * Action identifier. Can be:
   * - Built-in: 'navigate', 'edit', 'delete', 'pause', etc.
   * - Registered action key: 'generate_invite_code', etc.
   */
  action: string
  icon?: IconName
  variant?: "default" | "outline" | "destructive" | "primary"
  separator?: boolean
  /** 
   * If true, this action uses the entity actions system (API-based)
   * and will trigger a result modal if the action specifies it
   */
  isEntityAction?: boolean
}

export interface ListActionsConfig {
  item: ActionConfig[]
  folder?: ActionConfig[]
}

// Filters
export interface FilterOption {
  value: string
  label: string
}

export interface FilterConfig {
  id: string
  field: string
  label: string
  options: FilterOption[]
}

// Sort
export interface SortConfig {
  options: FilterOption[]
  default: string
}

// Stats
export interface StatConfig {
  field: string
  label: string
  icon: IconName
  color?: ColorName
  format?: "currency" | "currency-short" | "number" | "date"
}

// List View Config
export interface ListViewConfig {
  columns: ColumnConfig[]
  actions?: ListActionsConfig
  filters?: FilterConfig[]
  sort?: SortConfig
  stats?: StatConfig[]
}

// ============================================================================
// Detail View Types
// ============================================================================

// Top Bar
export interface TopBarStatConfig {
  field: string
  label: string
  icon: IconName
  format?: "currency" | "number" | "date"
}

export interface TopBarActionConfig {
  label: string
  icon: IconName
  action: string
  variant: "outline" | "primary" | "destructive"
}

export interface TopBarConfig {
  stats: TopBarStatConfig[]
  actions: TopBarActionConfig[]
  menuActions?: TopBarActionConfig[]
}

// Sidebar
export interface AvatarProfileConfig {
  avatarField: string
  avatarSize?: "sm" | "md" | "lg"
  avatarColor?: ColorName
  nameField: string
  subtitleField?: string
}

export interface SidebarFieldConfig {
  field: string
  icon?: IconName
  editable?: boolean
}

export interface SidebarConfig {
  title: string
  header?: {
    type: "avatar-profile"
    config: AvatarProfileConfig
  }
  fields: SidebarFieldConfig[]
  tagsField?: string
}

// Detail Sections (nested views)
export interface TimelineTypeIcon {
  icon: IconName
  color: ColorName
}

export interface TimelineConfig {
  dataField: string
  title: string
  subtitle?: string
  addButton?: { label: string; icon?: IconName }
  typeField: string
  descriptionField?: string
  dateField?: string
  typeIcons: Record<string, TimelineTypeIcon>
}

export interface NotesListConfig {
  dataField: string
  title: string
  subtitle?: string
  addButton?: { label: string; icon?: IconName }
  contentField?: string
  authorField?: string
  dateField?: string
}

export interface DealStatCard {
  field: string
  label: string
  format?: "currency" | "number"
  color?: ColorName
}

export interface DealsSummaryConfig {
  dataField?: string
  title: string
  subtitle?: string
  addButton?: { label: string; icon?: IconName }
  stats?: DealStatCard[]
  // Legacy support
  statsFields?: {
    totalRevenue: string
    wonDeals: string
    activeDeals: string
  }
}

export interface EmailListConfig {
  dataField?: string
  title: string
  subtitle?: string
  addButton?: { label: string; icon?: IconName }
  emptyState?: {
    icon: IconName
    title: string
    subtitle: string
  }
}

export type DetailSectionComponent = "timeline" | "notes-list" | "deals-summary" | "email-list" | "brand-identity" | "brand-voice" | "info-sections" | "file-library" | "entity-activity" | "relationships" | "entity-notes" | "json-inspector"

// Brand Identity Section Config
export interface BrandIdentityConfig {
  title: string
  subtitle?: string
  logosField: string
  colorsField: string
  typographyField: string
}

// Brand Voice Section Config
export interface BrandVoiceConfig {
  title: string
  subtitle?: string
  toneField: string
  customToneField?: string
  audienceField?: string
  keywordsField?: string
  competitorsField?: string
}

// Generic Info Sections Config
export type InfoContentType = "text" | "badges" | "tags" | "list"

export interface InfoBadgeItem {
  value: string
  label: string
  color?: string
}

export interface InfoSectionItemConfig {
  id: string
  title: string
  icon: IconName
  type: InfoContentType
  field: string // Field path in entity to get content from
  emptyText?: string
  // For badges type - mapping of values to labels/colors
  valueMap?: Record<string, { label: string; color?: string }>
}

export interface InfoSectionsConfig {
  title: string
  subtitle?: string
  icon?: IconName
  sections: InfoSectionItemConfig[]
}

// File Library Section Config
export interface FileLibraryConfig {
  title: string
  subtitle?: string
  icon?: IconName
  dataField: string
  accept?: string
  multiple?: boolean
  maxFiles?: number
  emptyText?: string
  addButtonLabel?: string
}

// Entity Activity Section Config (fetches real events from API)
export interface EntityActivityConfig {
  title: string
  subtitle?: string
  emptyText?: string
}

// Relationships Section Config
export interface RelationshipsConfig {
  title: string
  subtitle?: string
  emptyText?: string
}

// Entity Notes Section Config (real notes linked via entity_relationships)
export interface EntityNotesConfig {
  title: string
  subtitle?: string
  emptyText?: string
}

// JSON Inspector Section Config
export interface JsonInspectorConfig {
  title: string
  subtitle?: string
  editable?: boolean
}

export interface DetailSectionConfig {
  id: string
  label: string
  icon: IconName
  component: DetailSectionComponent
  config: TimelineConfig | NotesListConfig | DealsSummaryConfig | EmailListConfig | BrandIdentityConfig | BrandVoiceConfig | InfoSectionsConfig | FileLibraryConfig | EntityActivityConfig | RelationshipsConfig | EntityNotesConfig | JsonInspectorConfig
}

// Detail View Config
export interface DetailViewConfig {
  topBar: TopBarConfig
  sidebar: SidebarConfig
  sections: DetailSectionConfig[]
}

// ============================================================================
// Form View Types
// ============================================================================

export type FormFieldType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "currency"
  | "textarea"
  | "select"
  | "button-select"
  | "tags"
  | "color-picker"
  | "color"
  | "multi-select"
  | "file-upload"
  | "file-picker"
  | "logo-upload"
  | "columns-editor"
  | "api-key-readonly"
  | "entity-relationship"
  | "entity-fields-selector"
  | "toggle"
  | "schema-select"
  | "segment-filter-builder"
  | "platform-grid"
  | "form-builder"
  | "field-mapper"
  | "website-theme"
  | "date"

export interface ButtonSelectOption {
  value: string
  label: string
  color?: ColorName
}

// Color picker configuration
export interface ColorPickerConfig {
  maxColors?: number // defaults to 5
}

// Multi-select configuration (for selecting multiple options like tone of voice)
export interface MultiSelectConfig {
  minSelect?: number // minimum selections required
  maxSelect?: number // maximum selections allowed
  allowCustom?: boolean // allow custom text input
}

// File upload configuration
export interface FileUploadConfig {
  multiple?: boolean // allow multiple files
  accept?: string // file types to accept (e.g., "image/*", ".pdf,.doc")
  maxSize?: number // max file size in bytes
}

// File picker configuration (select from existing files)
export interface FilePickerConfig {
  accept?: string // mime type filter (e.g., "image/*")
  showPreview?: boolean // show preview of selected file (default true)
  publicUrl?: boolean // generate a long-lived public URL (for widgets, etc.)
}

// Logo upload configuration with specific slots
export interface LogoSlot {
  id: string
  label: string
  description?: string
  recommended?: string // recommended dimensions
}

export interface LogoUploadConfig {
  slots: LogoSlot[]
}

// Entity relationship configuration (search/select or create related entities)
export interface EntityRelationshipConfig {
  schemaKey: string           // e.g., 'pipeline', 'brand' - the entity type to search
  searchEndpoint?: string     // defaults to /api/entities/{schemaKey}
  displayField?: string       // field to show in dropdown, defaults to 'name'
  allowCreate?: boolean       // show "Create new..." option, defaults to true
  createFormConfigKey?: string // key to lookup form config for creation modal
  autoFillFields?: Record<string, string> // map of form fields to entity data fields for auto-filling
}

// Entity fields selector configuration (select fields from an entity schema)
export interface EntityFieldsSelectorConfig {
  schemaKey: string           // e.g., 'contact' - fetches fields_schema from this entity
  defaultSelected?: string[]  // fields selected by default
  requiredFields?: string[]   // fields that cannot be deselected (e.g., ['email'])
}

export interface FormFieldConfig {
  id: string
  label: string
  type: FormFieldType
  field?: string // defaults to id
  placeholder?: string
  description?: string // help text shown below the field
  icon?: IconName
  required?: boolean
  grid?: "full" | "half"
  rows?: number // for textarea
  options?: ButtonSelectOption[] // for select/button-select/multi-select
  colorPickerConfig?: ColorPickerConfig
  multiSelectConfig?: MultiSelectConfig
  fileUploadConfig?: FileUploadConfig
  filePickerConfig?: FilePickerConfig
  logoUploadConfig?: LogoUploadConfig
  entityRelationshipConfig?: EntityRelationshipConfig
  entityFieldsSelectorConfig?: EntityFieldsSelectorConfig
}

export interface FormSectionConfig {
  id: string
  label: string
  description?: string
  icon: IconName
  fields: FormFieldConfig[]
}

export interface FormViewConfig {
  title: string
  sidebarWidth?: number
  sections: FormSectionConfig[]
}

// ============================================================================
// Kanban View Types
// ============================================================================

export interface KanbanColumnConfig {
  id: string
  label: string
  color: ColorName
}

export interface KanbanCardFieldConfig {
  field: string
  type: "text" | "avatar" | "badge" | "date" | "priority"
  label?: string
  icon?: IconName
}

export interface KanbanPriorityConfig {
  field: string
  variants: Record<string, { color: ColorName; label: string; icon?: IconName }>
}

export interface KanbanViewConfig {
  columns: KanbanColumnConfig[]
  cardFields: {
    title: string
    subtitle?: string
    avatar?: { field: string; fallbackField: string }
    priority?: KanbanPriorityConfig
    dueDate?: string
    tags?: string
  }
  statusField: string
  emptyState?: {
    title: string
    subtitle: string
    icon: IconName
  }
}

// ============================================================================
// Inbox View Types
// ============================================================================

export interface InboxListItemConfig {
  titleField: string
  subtitleField?: string
  previewField?: string
  avatarField?: string
  timestampField: string
  statusField?: string
  priorityField?: string
  statusVariants?: Record<string, { color: ColorName; label: string; icon?: IconName }>
  priorityVariants?: Record<string, { color: ColorName; label: string; icon?: IconName }>
}

export interface InboxMessageConfig {
  senderField: string
  contentField: string
  timestampField: string
  attachmentsField?: string
}

export interface InboxDetailPanelConfig {
  title: string
  sections: {
    id: string
    label: string
    icon: IconName
    fields: SidebarFieldConfig[]
  }[]
}

export interface InboxViewConfig {
  listItem: InboxListItemConfig
  message: InboxMessageConfig
  detailPanel?: InboxDetailPanelConfig
  filters?: FilterConfig[]
  emptyState?: {
    title: string
    subtitle: string
    icon: IconName
  }
}

// ============================================================================
// Calendar View Types
// ============================================================================

export interface CalendarEventTypeConfig {
  id: string
  label: string
  color: ColorName
  icon: IconName
}

export interface CalendarEventFieldConfig {
  title: string
  description?: string
  startDate: string
  endDate?: string
  allDay?: string
  type: string
  attendees?: string
  location?: string
}

export interface CalendarViewConfig {
  eventTypes: CalendarEventTypeConfig[]
  eventFields: CalendarEventFieldConfig
  defaultView: "month" | "week" | "day"
  emptyState?: {
    title: string
    subtitle: string
    icon: IconName
  }
}

// ============================================================================
// Main View Config
// ============================================================================

export interface EntityLabelConfig {
  singular: string
  plural: string
}

export interface ViewConfig {
  key: string
  title: string
  icon: IconName
  entityLabel: EntityLabelConfig
  list?: ListViewConfig
  detail?: DetailViewConfig
  form?: FormViewConfig
  kanban?: KanbanViewConfig
  inbox?: InboxViewConfig
  calendar?: CalendarViewConfig
}
