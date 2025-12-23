/**
 * @super/editor
 * Custom TipTap-based rich text editor for React Native
 */

// Native components and hooks
export {
  SuperEditor,
  type SuperEditorComponentProps,
} from './native/SuperEditor';

export {
  useEditor,
  type UseEditorOptions,
  type UseEditorReturn,
} from './native/useEditor';

export {
  Toolbar,
  type ToolbarComponentProps,
  type ToolbarButton,
} from './native/Toolbar';

// Types
export {
  // Mention types
  type MentionStyle,
  type MentionStyleConfig,
  type MentionData,
  // File embed types
  type ImageAlignment,
  type FileEmbedAttrs,
  type FileEmbedClickPayload,
  type PasteImagePayload,
  type InsertFileEmbedPayload,
  type UpdateFileEmbedPayload,
  // Editor state
  type EditorState,
  initialEditorState,
  // Bridge messages
  type BridgeMessage,
  type BridgeMessageType,
  type ContentChangePayload,
  type StateChangePayload,
  type MentionClickPayload,
  // Commands
  type EditorCommand,
  type EditorCommandType,
  type SetContentPayload,
  type SetHeadingPayload,
  type InsertMentionPayload,
  // Component props
  type SuperEditorProps,
  type ToolbarProps,
  type SuperEditorRef,
  // Defaults
  DEFAULT_MENTION_STYLES,
} from './native/types';

// HTML generator (for advanced usage)
export { generateEditorHTML, type EditorHTMLConfig } from './web/editor-html';
