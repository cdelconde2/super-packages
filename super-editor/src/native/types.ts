/**
 * Types for the Super Editor library
 */

// ============================================================================
// Mention Types
// ============================================================================

export interface MentionStyle {
  /** Background color (CSS value) */
  backgroundColor: string;
  /** Text color (CSS value) */
  color: string;
  /** Optional border color */
  borderColor?: string;
}

export interface MentionStyleConfig {
  [entityType: string]: MentionStyle;
}

export interface MentionData {
  id: string;
  type: string;
  label: string;
}

// ============================================================================
// File Embed Types
// ============================================================================

export type ImageAlignment = 'left' | 'center' | 'right';

export interface FileEmbedAttrs {
  /** File entity UUID (null while uploading) */
  id: string | null;
  /** Temporary ID for tracking during upload */
  tempId: string | null;
  /** File name */
  name: string;
  /** MIME type */
  mimeType: string;
  /** File size in bytes */
  size: number | null;
  /** Download URL (null while uploading) */
  url: string | null;
  /** Base64 data URL for optimistic display */
  previewUrl: string | null;
  /** True while upload in progress */
  uploading: boolean;
  /** Error message if upload failed */
  error: string | null;
  /** Image width in pixels */
  width: number | null;
  /** Image alignment */
  alignment: ImageAlignment;
}

// ============================================================================
// Editor State Types
// ============================================================================

export interface EditorState {
  isBold: boolean;
  isItalic: boolean;
  isStrike: boolean;
  isCode: boolean;
  isBlockquote: boolean;
  isBulletList: boolean;
  isOrderedList: boolean;
  headingLevel: number | null;
  canUndo: boolean;
  canRedo: boolean;
}

export const initialEditorState: EditorState = {
  isBold: false,
  isItalic: false,
  isStrike: false,
  isCode: false,
  isBlockquote: false,
  isBulletList: false,
  isOrderedList: false,
  headingLevel: null,
  canUndo: false,
  canRedo: false,
};

// ============================================================================
// Bridge Message Types
// ============================================================================

export type BridgeMessageType =
  | 'ready'
  | 'contentChange'
  | 'stateChange'
  | 'mentionClick'
  | 'fileEmbedClick'
  | 'pasteImage'
  | 'focus'
  | 'blur';

export interface BridgeMessage {
  type: BridgeMessageType;
  payload?: unknown;
}

export interface ContentChangePayload {
  html: string;
}

export interface StateChangePayload extends EditorState {}

export interface MentionClickPayload {
  id: string;
  type: string;
  label: string;
}

export interface FileEmbedClickPayload {
  id: string | null;
  tempId: string | null;
  name: string;
  mimeType: string;
  action: 'download' | 'retry' | 'delete' | 'align';
  alignment?: ImageAlignment;
}

export interface PasteImagePayload {
  /** Base64 data URL of the pasted image */
  dataUrl: string;
  /** MIME type of the image */
  mimeType: string;
  /** Temporary ID for tracking the upload */
  tempId: string;
}

// ============================================================================
// Editor Commands (RN -> WebView)
// ============================================================================

export type EditorCommandType =
  | 'setContent'
  | 'getContent'
  | 'focus'
  | 'blur'
  | 'toggleBold'
  | 'toggleItalic'
  | 'toggleStrike'
  | 'toggleCode'
  | 'toggleBlockquote'
  | 'toggleBulletList'
  | 'toggleOrderedList'
  | 'toggleTaskList'
  | 'setHeading'
  | 'setParagraph'
  | 'setHorizontalRule'
  | 'insertMention'
  | 'insertFileEmbed'
  | 'updateFileEmbed'
  | 'undo'
  | 'redo';

export interface EditorCommand {
  type: EditorCommandType;
  payload?: unknown;
}

export interface SetContentPayload {
  html: string;
}

export interface SetHeadingPayload {
  level: 1 | 2 | 3;
}

export interface InsertMentionPayload {
  id: string;
  type: string;
  label: string;
}

export interface InsertFileEmbedPayload extends Partial<FileEmbedAttrs> {}

export interface UpdateFileEmbedPayload {
  /** The temporary ID to find the embed to update */
  tempId: string;
  /** Fields to update */
  updates: Partial<FileEmbedAttrs>;
}

// ============================================================================
// Component Props
// ============================================================================

export interface SuperEditorProps {
  /** Initial HTML content */
  initialContent?: string;
  /** Called when content changes */
  onContentChange?: (html: string) => void;
  /** Called when editor state changes (formatting, undo/redo availability) */
  onStateChange?: (state: EditorState) => void;
  /** Called when a mention is clicked */
  onMentionClick?: (id: string, type: string, label: string) => void;
  /** Called when a file embed action is triggered */
  onFileEmbedAction?: (payload: FileEmbedClickPayload) => void;
  /** Called when an image is pasted - handle upload and call insertFileEmbed */
  onPasteImage?: (payload: PasteImagePayload) => void;
  /** Called when editor gains focus */
  onFocus?: () => void;
  /** Called when editor loses focus */
  onBlur?: () => void;
  /** Called when editor is ready */
  onReady?: () => void;
  /** Custom CSS to inject into the editor */
  editorStyles?: string;
  /** Mention pill styles per entity type */
  mentionStyles?: MentionStyleConfig;
  /** Placeholder text for regular content */
  placeholder?: string;
  /** Placeholder text for the first line title (H1) */
  titlePlaceholder?: string;
  /** Whether the editor is editable */
  editable?: boolean;
  /** Auto focus on mount */
  autoFocus?: boolean;
}

export interface ToolbarProps {
  /** Current editor state */
  state: EditorState;
  /** Execute a command */
  onCommand: (command: EditorCommandType, payload?: unknown) => void;
  /** Custom style */
  style?: object;
}

// ============================================================================
// Editor Ref Type
// ============================================================================

export interface SuperEditorRef {
  /** Set HTML content */
  setContent: (html: string) => void;
  /** Get current HTML content */
  getContent: () => Promise<string>;
  /** Focus the editor */
  focus: () => void;
  /** Blur the editor */
  blur: () => void;
  /** Insert a mention at cursor */
  insertMention: (id: string, type: string, label: string) => void;
  /** Insert a file embed at cursor */
  insertFileEmbed: (attrs: Partial<FileEmbedAttrs>) => void;
  /** Update an existing file embed by tempId */
  updateFileEmbed: (tempId: string, updates: Partial<FileEmbedAttrs>) => void;
  /** Execute a formatting command */
  executeCommand: (command: EditorCommandType, payload?: unknown) => void;
  /** Current editor state */
  state: EditorState;
}

// ============================================================================
// Default Mention Styles
// ============================================================================

export const DEFAULT_MENTION_STYLES: MentionStyleConfig = {
  note: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
  },
  task: {
    backgroundColor: '#d1fae5',
    color: '#047857',
  },
  project: {
    backgroundColor: '#ede9fe',
    color: '#6d28d9',
  },
  contact: {
    backgroundColor: '#fef3c7',
    color: '#b45309',
  },
  file: {
    backgroundColor: '#cffafe',
    color: '#0e7490',
  },
  user: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
  },
};
