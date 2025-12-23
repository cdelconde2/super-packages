/**
 * useEditor Hook
 * Manages editor state and provides command execution
 */

import { useRef, useState, useCallback } from 'react';
import type { WebView } from 'react-native-webview';
import type {
  EditorState,
  EditorCommandType,
  MentionStyleConfig,
  SuperEditorRef,
  FileEmbedAttrs,
  FileEmbedClickPayload,
  PasteImagePayload,
} from './types';
import { initialEditorState } from './types';

export interface UseEditorOptions {
  /** Initial HTML content */
  initialContent?: string;
  /** Called when content changes */
  onContentChange?: (html: string) => void;
  /** Called when editor state changes */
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
  /** Mention styles config */
  mentionStyles?: MentionStyleConfig;
}

export interface UseEditorReturn {
  /** Ref to attach to WebView */
  webViewRef: React.RefObject<WebView>;
  /** Current editor state */
  state: EditorState;
  /** Whether editor is ready */
  isReady: boolean;
  /** Execute a command */
  executeCommand: (command: EditorCommandType, payload?: unknown) => void;
  /** Set content */
  setContent: (html: string) => void;
  /** Get content (triggers callback via onContentChange) */
  getContent: () => void;
  /** Focus editor */
  focus: () => void;
  /** Blur editor */
  blur: () => void;
  /** Insert a mention */
  insertMention: (id: string, type: string, label: string) => void;
  /** Insert a file embed */
  insertFileEmbed: (attrs: Partial<FileEmbedAttrs>) => void;
  /** Update an existing file embed by tempId */
  updateFileEmbed: (tempId: string, updates: Partial<FileEmbedAttrs>) => void;
  /** Toggle bold */
  toggleBold: () => void;
  /** Toggle italic */
  toggleItalic: () => void;
  /** Toggle strike */
  toggleStrike: () => void;
  /** Toggle code */
  toggleCode: () => void;
  /** Toggle blockquote */
  toggleBlockquote: () => void;
  /** Toggle bullet list */
  toggleBulletList: () => void;
  /** Toggle ordered list */
  toggleOrderedList: () => void;
  /** Set heading level */
  setHeading: (level: 1 | 2 | 3) => void;
  /** Set to paragraph */
  setParagraph: () => void;
  /** Undo */
  undo: () => void;
  /** Redo */
  redo: () => void;
  /** Handle messages from WebView */
  handleMessage: (event: { nativeEvent: { data: string } }) => void;
  /** Get ref object for imperative access */
  getRef: () => SuperEditorRef;
}

/**
 * Hook for managing the Super Editor
 */
export function useEditor(options: UseEditorOptions = {}): UseEditorReturn {
  const {
    onContentChange,
    onStateChange,
    onMentionClick,
    onFileEmbedAction,
    onPasteImage,
    onFocus,
    onBlur,
    onReady,
  } = options;

  const webViewRef = useRef<WebView>(null);
  const [state, setState] = useState<EditorState>(initialEditorState);
  const [isReady, setIsReady] = useState(false);
  const contentRef = useRef<string>('');

  /**
   * Send a command to the WebView
   */
  const executeCommand = useCallback((command: EditorCommandType, payload?: unknown) => {
    if (webViewRef.current) {
      const message = JSON.stringify({ type: command, payload });
      webViewRef.current.postMessage(message);
    }
  }, []);

  /**
   * Handle messages from the WebView
   */
  const handleMessage = useCallback((event: { nativeEvent: { data: string } }) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      
      switch (message.type) {
        case 'ready':
          setIsReady(true);
          onReady?.();
          break;

        case 'contentChange':
          contentRef.current = message.payload.html;
          onContentChange?.(message.payload.html);
          break;

        case 'stateChange':
          setState(message.payload);
          onStateChange?.(message.payload);
          break;

        case 'mentionClick':
          onMentionClick?.(
            message.payload.id,
            message.payload.type,
            message.payload.label
          );
          break;

        case 'fileEmbedClick':
          onFileEmbedAction?.(message.payload as FileEmbedClickPayload);
          break;

        case 'pasteImage':
          onPasteImage?.(message.payload as PasteImagePayload);
          break;

        case 'focus':
          onFocus?.();
          break;

        case 'blur':
          onBlur?.();
          break;
      }
    } catch (e) {
      // Ignore non-JSON messages
    }
  }, [onContentChange, onStateChange, onMentionClick, onFileEmbedAction, onPasteImage, onFocus, onBlur, onReady]);

  // Command shortcuts
  const setContent = useCallback((html: string) => {
    executeCommand('setContent', { html });
  }, [executeCommand]);

  const getContent = useCallback(() => {
    executeCommand('getContent');
  }, [executeCommand]);

  const focus = useCallback(() => {
    executeCommand('focus');
  }, [executeCommand]);

  const blur = useCallback(() => {
    executeCommand('blur');
  }, [executeCommand]);

  const insertMention = useCallback((id: string, type: string, label: string) => {
    executeCommand('insertMention', { id, type, label });
  }, [executeCommand]);

  const insertFileEmbed = useCallback((attrs: Partial<FileEmbedAttrs>) => {
    executeCommand('insertFileEmbed', attrs);
  }, [executeCommand]);

  const updateFileEmbed = useCallback((tempId: string, updates: Partial<FileEmbedAttrs>) => {
    executeCommand('updateFileEmbed', { tempId, updates });
  }, [executeCommand]);

  const toggleBold = useCallback(() => {
    executeCommand('toggleBold');
  }, [executeCommand]);

  const toggleItalic = useCallback(() => {
    executeCommand('toggleItalic');
  }, [executeCommand]);

  const toggleStrike = useCallback(() => {
    executeCommand('toggleStrike');
  }, [executeCommand]);

  const toggleCode = useCallback(() => {
    executeCommand('toggleCode');
  }, [executeCommand]);

  const toggleBlockquote = useCallback(() => {
    executeCommand('toggleBlockquote');
  }, [executeCommand]);

  const toggleBulletList = useCallback(() => {
    executeCommand('toggleBulletList');
  }, [executeCommand]);

  const toggleOrderedList = useCallback(() => {
    executeCommand('toggleOrderedList');
  }, [executeCommand]);

  const setHeading = useCallback((level: 1 | 2 | 3) => {
    executeCommand('setHeading', { level });
  }, [executeCommand]);

  const setParagraph = useCallback(() => {
    executeCommand('setParagraph');
  }, [executeCommand]);

  const undo = useCallback(() => {
    executeCommand('undo');
  }, [executeCommand]);

  const redo = useCallback(() => {
    executeCommand('redo');
  }, [executeCommand]);

  /**
   * Get ref object for imperative access
   */
  const getRef = useCallback((): SuperEditorRef => ({
    setContent,
    getContent: () => Promise.resolve(contentRef.current),
    focus,
    blur,
    insertMention,
    insertFileEmbed,
    updateFileEmbed,
    executeCommand,
    state,
  }), [setContent, focus, blur, insertMention, insertFileEmbed, updateFileEmbed, executeCommand, state]);

  return {
    webViewRef,
    state,
    isReady,
    executeCommand,
    setContent,
    getContent,
    focus,
    blur,
    insertMention,
    insertFileEmbed,
    updateFileEmbed,
    toggleBold,
    toggleItalic,
    toggleStrike,
    toggleCode,
    toggleBlockquote,
    toggleBulletList,
    toggleOrderedList,
    setHeading,
    setParagraph,
    undo,
    redo,
    handleMessage,
    getRef,
  };
}
