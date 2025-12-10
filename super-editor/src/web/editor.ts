/**
 * TipTap Editor Setup for WebView
 * This file creates and configures the TipTap editor instance
 */

import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { MentionExtension } from './mention-extension';
import {
  notifyReady,
  notifyContentChange,
  notifyStateChange,
  notifyFocus,
  notifyBlur,
  getEditorState,
  setupMessageListener,
} from './bridge';
import type { MentionStyleConfig } from '../native/types';

// Import styles
import './styles.css';

export interface EditorConfig {
  /** Initial HTML content */
  initialContent?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Whether editor is editable */
  editable?: boolean;
  /** Auto focus on init */
  autoFocus?: boolean;
  /** Custom mention styles */
  mentionStyles?: MentionStyleConfig;
  /** Additional custom CSS */
  customStyles?: string;
}

/**
 * Apply mention styles as CSS variables
 */
function applyMentionStyles(styles: MentionStyleConfig): void {
  const root = document.documentElement;
  
  for (const [type, style] of Object.entries(styles)) {
    root.style.setProperty(`--mention-${type}-bg`, style.backgroundColor);
    root.style.setProperty(`--mention-${type}-color`, style.color);
    if (style.borderColor) {
      root.style.setProperty(`--mention-${type}-border`, style.borderColor);
    }
  }
}

/**
 * Inject custom CSS into the document
 */
function injectCustomStyles(css: string): void {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
}

/**
 * Create and initialize the TipTap editor
 */
export function createEditor(config: EditorConfig = {}): Editor {
  const {
    initialContent = '',
    placeholder = 'Start writing...',
    editable = true,
    autoFocus = false,
    mentionStyles,
    customStyles,
  } = config;

  // Apply custom mention styles if provided
  if (mentionStyles) {
    applyMentionStyles(mentionStyles);
  }

  // Inject custom CSS if provided
  if (customStyles) {
    injectCustomStyles(customStyles);
  }

  // Create editor container if not exists
  let container = document.getElementById('editor');
  if (!container) {
    container = document.createElement('div');
    container.id = 'editor';
    container.className = 'editor-container';
    document.body.appendChild(container);
  }

  // Create the editor
  const editor = new Editor({
    element: container,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        // Disable history to prevent issues with bridge
        history: {
          depth: 100,
        },
      }),
      Placeholder.configure({
        placeholder,
        emptyEditorClass: 'is-editor-empty',
      }),
      MentionExtension,
    ],
    content: initialContent,
    editable,
    autofocus: autoFocus ? 'end' : false,

    // Event handlers
    onUpdate: ({ editor }) => {
      // Notify content change
      const html = editor.getHTML();
      notifyContentChange(html);

      // Notify state change
      const state = getEditorState(editor);
      notifyStateChange(state);
    },

    onSelectionUpdate: ({ editor }) => {
      // Notify state change on selection
      const state = getEditorState(editor);
      notifyStateChange(state);
    },

    onFocus: () => {
      notifyFocus();
    },

    onBlur: () => {
      notifyBlur();
    },

    onCreate: ({ editor }) => {
      // Set up message listener for commands from RN
      setupMessageListener(editor);

      // Notify RN that editor is ready
      notifyReady();

      // Send initial state
      const state = getEditorState(editor);
      notifyStateChange(state);
    },
  });

  return editor;
}

/**
 * Parse config from URL parameters (used when loading in WebView)
 */
function parseConfigFromURL(): EditorConfig {
  const params = new URLSearchParams(window.location.search);
  
  const config: EditorConfig = {};
  
  if (params.has('placeholder')) {
    config.placeholder = params.get('placeholder') || undefined;
  }
  
  if (params.has('editable')) {
    config.editable = params.get('editable') !== 'false';
  }
  
  if (params.has('autoFocus')) {
    config.autoFocus = params.get('autoFocus') === 'true';
  }

  return config;
}

/**
 * Initialize editor when DOM is ready
 * This is called automatically when the HTML loads
 */
export function initEditor(): void {
  const config = parseConfigFromURL();
  
  // Check for initial content passed via window
  const windowConfig = (window as unknown as { __EDITOR_CONFIG__?: EditorConfig }).__EDITOR_CONFIG__;
  if (windowConfig) {
    Object.assign(config, windowConfig);
  }

  createEditor(config);
}

// Auto-initialize on DOMContentLoaded
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEditor);
  } else {
    initEditor();
  }
}
