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
  | 'setHeading'
  | 'setParagraph'
  | 'insertMention'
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
