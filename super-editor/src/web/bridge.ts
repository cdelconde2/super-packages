/**
 * Bridge for communication between WebView and React Native
 */

import type { Editor } from '@tiptap/core';
import type {
  BridgeMessage,
  EditorCommand,
  EditorState,
  InsertMentionPayload,
  SetContentPayload,
  SetHeadingPayload,
} from '../native/types';

// Type for React Native WebView injected object
declare global {
  interface Window {
    ReactNativeWebView?: {
      postMessage: (message: string) => void;
    };
  }
}

/**
 * Send a message to React Native
 */
export function sendToRN(message: BridgeMessage): void {
  if (window.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify(message));
  } else {
    // Debug mode - log to console
    console.log('[Bridge -> RN]', message);
  }
}

/**
 * Notify RN that the editor is ready
 */
export function notifyReady(): void {
  sendToRN({ type: 'ready' });
}

/**
 * Notify RN of content changes
 */
export function notifyContentChange(html: string): void {
  sendToRN({
    type: 'contentChange',
    payload: { html },
  });
}

/**
 * Notify RN of editor state changes
 */
export function notifyStateChange(state: EditorState): void {
  sendToRN({
    type: 'stateChange',
    payload: state,
  });
}

/**
 * Notify RN when a mention is clicked
 */
export function notifyMentionClick(id: string, type: string, label: string): void {
  sendToRN({
    type: 'mentionClick',
    payload: { id, type, label },
  });
}

/**
 * Notify RN of focus event
 */
export function notifyFocus(): void {
  sendToRN({ type: 'focus' });
}

/**
 * Notify RN of blur event
 */
export function notifyBlur(): void {
  sendToRN({ type: 'blur' });
}

/**
 * Get current editor state from TipTap editor
 */
export function getEditorState(editor: Editor): EditorState {
  return {
    isBold: editor.isActive('bold'),
    isItalic: editor.isActive('italic'),
    isStrike: editor.isActive('strike'),
    isCode: editor.isActive('code'),
    isBlockquote: editor.isActive('blockquote'),
    isBulletList: editor.isActive('bulletList'),
    isOrderedList: editor.isActive('orderedList'),
    headingLevel: editor.isActive('heading', { level: 1 })
      ? 1
      : editor.isActive('heading', { level: 2 })
        ? 2
        : editor.isActive('heading', { level: 3 })
          ? 3
          : null,
    canUndo: editor.can().undo(),
    canRedo: editor.can().redo(),
  };
}

/**
 * Handle commands from React Native
 */
export function handleCommand(editor: Editor, command: EditorCommand): void {
  switch (command.type) {
    case 'setContent': {
      const payload = command.payload as SetContentPayload;
      editor.commands.setContent(payload.html, false);
      break;
    }

    case 'getContent': {
      const html = editor.getHTML();
      notifyContentChange(html);
      break;
    }

    case 'focus':
      editor.commands.focus();
      break;

    case 'blur':
      editor.commands.blur();
      break;

    case 'toggleBold':
      editor.chain().focus().toggleBold().run();
      break;

    case 'toggleItalic':
      editor.chain().focus().toggleItalic().run();
      break;

    case 'toggleStrike':
      editor.chain().focus().toggleStrike().run();
      break;

    case 'toggleCode':
      editor.chain().focus().toggleCode().run();
      break;

    case 'toggleBlockquote':
      editor.chain().focus().toggleBlockquote().run();
      break;

    case 'toggleBulletList':
      editor.chain().focus().toggleBulletList().run();
      break;

    case 'toggleOrderedList':
      editor.chain().focus().toggleOrderedList().run();
      break;

    case 'setHeading': {
      const payload = command.payload as SetHeadingPayload;
      editor.chain().focus().toggleHeading({ level: payload.level }).run();
      break;
    }

    case 'setParagraph':
      editor.chain().focus().setParagraph().run();
      break;

    case 'insertMention': {
      const payload = command.payload as InsertMentionPayload;
      editor
        .chain()
        .focus()
        .insertContent([
          {
            type: 'mention',
            attrs: {
              id: payload.id,
              type: payload.type,
              label: payload.label,
            },
          },
          { type: 'text', text: ' ' },
        ])
        .run();
      break;
    }

    case 'undo':
      editor.chain().focus().undo().run();
      break;

    case 'redo':
      editor.chain().focus().redo().run();
      break;

    default:
      console.warn('[Bridge] Unknown command:', command.type);
  }
}

/**
 * Set up message listener for commands from React Native
 */
export function setupMessageListener(editor: Editor): () => void {
  const handler = (event: MessageEvent) => {
    try {
      const command = JSON.parse(event.data) as EditorCommand;
      handleCommand(editor, command);
    } catch (e) {
      // Ignore non-JSON messages
    }
  };

  // Listen for messages from RN WebView
  window.addEventListener('message', handler);
  document.addEventListener('message', handler as EventListener);

  // Return cleanup function
  return () => {
    window.removeEventListener('message', handler);
    document.removeEventListener('message', handler as EventListener);
  };
}
