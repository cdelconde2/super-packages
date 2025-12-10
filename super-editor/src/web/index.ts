/**
 * Web module exports
 * These are used internally by the native components
 */

export { createEditor, initEditor } from './editor';
export { MentionExtension } from './mention-extension';
export {
  sendToRN,
  notifyReady,
  notifyContentChange,
  notifyStateChange,
  notifyMentionClick,
  notifyFocus,
  notifyBlur,
  getEditorState,
  handleCommand,
  setupMessageListener,
} from './bridge';
