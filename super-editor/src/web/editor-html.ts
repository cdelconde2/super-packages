/**
 * HTML template for the WebView editor
 * This generates the HTML string that gets loaded into the WebView
 */

import type { MentionStyleConfig } from '../native/types';

export interface EditorHTMLConfig {
  initialContent?: string;
  placeholder?: string;
  titlePlaceholder?: string;
  editable?: boolean;
  autoFocus?: boolean;
  mentionStyles?: MentionStyleConfig;
  customStyles?: string;
}

/**
 * Generate CSS variables for mention styles
 */
function getMentionStylesCSS(styles?: MentionStyleConfig): string {
  if (!styles) return '';
  
  const vars: string[] = [];
  for (const [type, style] of Object.entries(styles)) {
    vars.push(`--mention-${type}-bg: ${style.backgroundColor};`);
    vars.push(`--mention-${type}-color: ${style.color};`);
    if (style.borderColor) {
      vars.push(`--mention-${type}-border: ${style.borderColor};`);
    }
  }
  
  return vars.length > 0 ? `:root { ${vars.join(' ')} }` : '';
}

/**
 * Generate the complete HTML for the editor WebView
 */
export function generateEditorHTML(config: EditorHTMLConfig = {}): string {
  const {
    initialContent = '',
    placeholder = 'Start writing...',
    titlePlaceholder = 'Note title...',
    editable = true,
    autoFocus = false,
    mentionStyles,
    customStyles = '',
  } = config;

  const mentionStylesCSS = getMentionStylesCSS(mentionStyles);
  
  // For empty content, start with H1
  const contentToUse = (!initialContent || initialContent === '' || initialContent === '<p></p>') 
    ? '<h1></h1>' 
    : initialContent;
  const escapedContent = JSON.stringify(contentToUse);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="format-detection" content="telephone=no">
  <title>Editor</title>
  <style>
    /* Base styles */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      height: 100%;
      width: 100%;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      color: #1e293b;
      background: #ffffff;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      -webkit-tap-highlight-color: transparent;
    }

    .editor-container {
      height: 100%;
      width: 100%;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }

    .ProseMirror {
      min-height: 100%;
      padding: 16px;
      outline: none;
    }

    .ProseMirror:focus {
      outline: none;
    }

    /* Placeholder - supports both paragraphs and headings */
    .ProseMirror .is-empty::before {
      content: attr(data-placeholder);
      float: left;
      color: #94a3b8;
      pointer-events: none;
      height: 0;
    }

    /* Typography */
    .ProseMirror p {
      margin: 0 0 12px 0;
    }

    .ProseMirror h1 {
      font-size: 28px;
      font-weight: 700;
      margin: 24px 0 12px 0;
      line-height: 1.3;
      color: #0f172a;
    }

    .ProseMirror h2 {
      font-size: 22px;
      font-weight: 600;
      margin: 20px 0 10px 0;
      line-height: 1.35;
      color: #0f172a;
    }

    .ProseMirror h3 {
      font-size: 18px;
      font-weight: 600;
      margin: 16px 0 8px 0;
      line-height: 1.4;
      color: #0f172a;
    }

    .ProseMirror h1:first-child,
    .ProseMirror h2:first-child,
    .ProseMirror h3:first-child {
      margin-top: 0;
    }

    /* Lists */
    .ProseMirror ul,
    .ProseMirror ol {
      padding-left: 24px;
      margin: 0 0 12px 0;
    }

    .ProseMirror li {
      margin: 4px 0;
    }

    .ProseMirror li p {
      margin: 0;
    }

    /* Blockquote */
    .ProseMirror blockquote {
      border-left: 3px solid #e2e8f0;
      padding-left: 16px;
      margin: 12px 0;
      color: #64748b;
      font-style: italic;
    }

    /* Code */
    .ProseMirror code {
      background: #f1f5f9;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'SF Mono', Monaco, 'Cascadia Code', monospace;
      font-size: 14px;
      color: #be185d;
    }

    .ProseMirror pre {
      background: #1e293b;
      color: #e2e8f0;
      padding: 16px;
      border-radius: 8px;
      margin: 12px 0;
      overflow-x: auto;
      font-family: 'SF Mono', Monaco, 'Cascadia Code', monospace;
      font-size: 14px;
      line-height: 1.5;
    }

    .ProseMirror pre code {
      background: none;
      padding: 0;
      color: inherit;
      font-size: inherit;
    }

    /* Horizontal Rule */
    .ProseMirror hr {
      border: none;
      border-top: 2px solid #e2e8f0;
      margin: 24px 0;
    }

    /* Strong & Emphasis */
    .ProseMirror strong {
      font-weight: 600;
    }

    .ProseMirror em {
      font-style: italic;
    }

    .ProseMirror s {
      text-decoration: line-through;
      color: #94a3b8;
    }

    /* Links */
    .ProseMirror a {
      color: #2563eb;
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    /* Mentions */
    .mention {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 6px;
      font-weight: 500;
      font-size: 14px;
      text-decoration: none;
      cursor: pointer;
      transition: opacity 0.15s ease;
      vertical-align: baseline;
      white-space: nowrap;
    }

    .mention:hover,
    .mention:active {
      opacity: 0.85;
    }

    /* Mention type styles */
    .mention[data-type="note"] {
      background-color: var(--mention-note-bg, #f1f5f9);
      color: var(--mention-note-color, #475569);
    }

    .mention[data-type="task"] {
      background-color: var(--mention-task-bg, #d1fae5);
      color: var(--mention-task-color, #047857);
    }

    .mention[data-type="project"] {
      background-color: var(--mention-project-bg, #ede9fe);
      color: var(--mention-project-color, #6d28d9);
    }

    .mention[data-type="contact"] {
      background-color: var(--mention-contact-bg, #fef3c7);
      color: var(--mention-contact-color, #b45309);
    }

    .mention[data-type="file"] {
      background-color: var(--mention-file-bg, #cffafe);
      color: var(--mention-file-color, #0e7490);
    }

    .mention[data-type="user"] {
      background-color: var(--mention-user-bg, #dbeafe);
      color: var(--mention-user-color, #1d4ed8);
    }

    /* Selection */
    .ProseMirror ::selection {
      background: #bfdbfe;
    }

    .ProseMirror .ProseMirror-selectednode {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
      border-radius: 4px;
    }

    /* File Embed Styles */
    .file-embed {
      margin: 12px 0;
      user-select: none;
    }

    .file-embed-wrapper {
      display: flex;
    }

    .file-embed-wrapper[data-alignment="left"] {
      justify-content: flex-start;
    }

    .file-embed-wrapper[data-alignment="center"] {
      justify-content: center;
    }

    .file-embed-wrapper[data-alignment="right"] {
      justify-content: flex-end;
    }

    .file-embed-image-container {
      position: relative;
      display: inline-block;
      border-radius: 8px;
      overflow: hidden;
      border: 2px solid #e2e8f0;
      background: #f8fafc;
      max-width: 100%;
    }

    .file-embed-image-container.selected {
      border-color: #3b82f6;
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
    }

    .file-embed-image-container.uploading {
      opacity: 0.7;
    }

    .file-embed-image {
      display: block;
      max-width: 100%;
      max-height: 400px;
      object-fit: contain;
    }

    .file-embed-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.8);
    }

    .file-embed-overlay-content {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      border: 1px solid #e2e8f0;
    }

    .file-embed-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid #e2e8f0;
      border-top-color: #3b82f6;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .file-embed-error {
      color: #dc2626;
      font-size: 13px;
      font-weight: 500;
    }

    .file-embed-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 8px;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
    }

    .file-embed-toolbar-left {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .file-embed-toolbar-right {
      display: flex;
      align-items: center;
      gap: 4px;
      flex: 1;
      justify-content: flex-end;
      min-width: 0;
    }

    .file-embed-name {
      font-size: 10px;
      color: #94a3b8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 150px;
    }

    .file-embed-btn {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      background: transparent;
      border-radius: 4px;
      cursor: pointer;
      color: #94a3b8;
      transition: all 0.15s;
    }

    .file-embed-btn:hover {
      background: #e2e8f0;
      color: #475569;
    }

    .file-embed-btn.active {
      background: #dbeafe;
      color: #2563eb;
    }

    .file-embed-btn.delete:hover {
      background: #fee2e2;
      color: #dc2626;
    }

    /* Non-image file card */
    .file-embed-card {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      max-width: 320px;
    }

    .file-embed-card.selected {
      border-color: #3b82f6;
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
    }

    .file-embed-card-icon {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f1f5f9;
      border-radius: 8px;
      flex-shrink: 0;
    }

    .file-embed-card-icon svg {
      width: 20px;
      height: 20px;
      color: #64748b;
    }

    .file-embed-card-info {
      flex: 1;
      min-width: 0;
    }

    .file-embed-card-name {
      font-size: 14px;
      font-weight: 500;
      color: #334155;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .file-embed-card-meta {
      font-size: 12px;
      color: #94a3b8;
    }

    .file-embed-card-action {
      padding: 8px;
      border: none;
      background: transparent;
      border-radius: 8px;
      cursor: pointer;
      color: #94a3b8;
      transition: all 0.15s;
    }

    .file-embed-card-action:hover {
      background: #f1f5f9;
      color: #475569;
    }

    /* Task List Styles */
    ul[data-type="taskList"] {
      list-style: none;
      padding-left: 0;
      margin: 0 0 12px 0;
    }

    ul[data-type="taskList"] li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 4px;
    }

    ul[data-type="taskList"] li > label {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      margin-top: 3px;
      cursor: pointer;
    }

    ul[data-type="taskList"] li > label input[type="checkbox"] {
      width: 16px;
      height: 16px;
      cursor: pointer;
      accent-color: #3b82f6;
    }

    ul[data-type="taskList"] li > div {
      flex: 1;
      min-width: 0;
    }

    ul[data-type="taskList"] li[data-checked="true"] > div {
      text-decoration: line-through;
      color: #94a3b8;
    }

    ul[data-type="taskList"] li > div p {
      margin: 0;
    }

    /* Custom mention styles */
    ${mentionStylesCSS}

    /* Custom user styles */
    ${customStyles}
  </style>
</head>
<body>
  <div id="editor" class="editor-container"></div>

  <script type="module">
    // TipTap imports via CDN (using esm.sh)
    import { Editor, Extension } from 'https://esm.sh/@tiptap/core@2.1.16';
    import StarterKit from 'https://esm.sh/@tiptap/starter-kit@2.1.16';
    import Placeholder from 'https://esm.sh/@tiptap/extension-placeholder@2.1.16';
    import TaskList from 'https://esm.sh/@tiptap/extension-task-list@2.1.16';
    import TaskItem from 'https://esm.sh/@tiptap/extension-task-item@2.1.16';
    import { Node, mergeAttributes } from 'https://esm.sh/@tiptap/core@2.1.16';

    // Configuration values
    const TITLE_PLACEHOLDER = ${JSON.stringify(titlePlaceholder)};
    const CONTENT_PLACEHOLDER = ${JSON.stringify(placeholder)};

    // Bridge functions
    function sendToRN(message) {
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify(message));
      } else {
        console.log('[Bridge -> RN]', message);
      }
    }

    function notifyReady() {
      sendToRN({ type: 'ready' });
    }

    function notifyContentChange(html) {
      sendToRN({ type: 'contentChange', payload: { html } });
    }

    function notifyStateChange(state) {
      sendToRN({ type: 'stateChange', payload: state });
    }

    function notifyMentionClick(id, type, label) {
      sendToRN({ type: 'mentionClick', payload: { id, type, label } });
    }

    function notifyFileEmbedClick(payload) {
      sendToRN({ type: 'fileEmbedClick', payload });
    }

    function notifyPasteImage(dataUrl, mimeType, tempId) {
      sendToRN({ type: 'pasteImage', payload: { dataUrl, mimeType, tempId } });
    }

    function notifyFocus() {
      sendToRN({ type: 'focus' });
    }

    function notifyBlur() {
      sendToRN({ type: 'blur' });
    }

    function getEditorState(editor) {
      return {
        isBold: editor.isActive('bold'),
        isItalic: editor.isActive('italic'),
        isStrike: editor.isActive('strike'),
        isCode: editor.isActive('code'),
        isBlockquote: editor.isActive('blockquote'),
        isBulletList: editor.isActive('bulletList'),
        isOrderedList: editor.isActive('orderedList'),
        headingLevel: editor.isActive('heading', { level: 1 }) ? 1
          : editor.isActive('heading', { level: 2 }) ? 2
          : editor.isActive('heading', { level: 3 }) ? 3
          : null,
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
      };
    }

    // Mention Extension
    const MentionExtension = Node.create({
      name: 'mention',
      group: 'inline',
      inline: true,
      selectable: true,
      atom: true,

      addAttributes() {
        return {
          id: {
            default: null,
            parseHTML: el => el.getAttribute('data-id'),
            renderHTML: attrs => ({ 'data-id': attrs.id }),
          },
          type: {
            default: 'note',
            parseHTML: el => el.getAttribute('data-type') || 'note',
            renderHTML: attrs => ({ 'data-type': attrs.type }),
          },
          label: {
            default: null,
            parseHTML: el => el.getAttribute('data-label'),
            renderHTML: attrs => ({ 'data-label': attrs.label }),
          },
        };
      },

      parseHTML() {
        return [
          { tag: 'span[data-mention]' },
          { tag: 'a[data-mention]' },
          // Legacy format: parse href to extract type
          {
            tag: 'a[href^="super://entity/"]',
            getAttrs: el => {
              const href = el.getAttribute('href') || '';
              const match = href.match(/super:\\/\\/entity\\/(\\w+)\\/([\\w-]+)/);
              if (match) {
                return {
                  type: match[1],
                  id: match[2],
                  label: el.textContent?.replace(/^@/, '') || '',
                };
              }
              return {};
            },
          },
        ];
      },

      renderHTML({ node, HTMLAttributes }) {
        return [
          'span',
          mergeAttributes({ 'data-mention': '', class: 'mention' }, HTMLAttributes),
          '@' + (node.attrs.label || 'unknown'),
        ];
      },

      addKeyboardShortcuts() {
        return {
          Backspace: () => this.editor.commands.command(({ tr, state }) => {
            let isMention = false;
            const { selection } = state;
            const { empty, anchor } = selection;
            if (!empty) return false;
            state.doc.nodesBetween(anchor - 1, anchor, (node, pos) => {
              if (node.type.name === this.name) {
                isMention = true;
                tr.insertText('', pos, pos + node.nodeSize);
                return false;
              }
            });
            return isMention;
          }),
        };
      },

      addNodeView() {
        return ({ node }) => {
          const dom = document.createElement('span');
          const type = node.attrs.type || 'note';
          const id = node.attrs.id || '';
          const label = node.attrs.label || 'unknown';
          
          // Set attributes for CSS styling and data access
          dom.setAttribute('data-mention', 'true');
          dom.setAttribute('data-id', id);
          dom.setAttribute('data-type', type);
          dom.setAttribute('data-label', label);
          dom.className = 'mention';
          dom.textContent = '@' + label;
          
          // Make it look interactive
          dom.style.cursor = 'pointer';

          const handleClick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            notifyMentionClick(id, type, label);
          };

          // Handle both click and touch
          dom.addEventListener('click', handleClick);
          let touchStartTime = 0;
          dom.addEventListener('touchstart', () => { touchStartTime = Date.now(); }, { passive: true });
          dom.addEventListener('touchend', (e) => {
            // Only trigger if it was a quick tap (not a scroll)
            if (Date.now() - touchStartTime < 300) {
              handleClick(e);
            }
          });

          return { dom };
        };
      },
    });

    // ============================================================================
    // FileEmbed Extension
    // ============================================================================

    // Helper: Format file size
    function formatFileSize(bytes) {
      if (!bytes) return '—';
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    // Helper: Check if mime type is image
    function isImageType(mimeType) {
      return mimeType && mimeType.startsWith('image/');
    }

    // Helper: Get file icon SVG based on mime type
    function getFileIconSVG(mimeType) {
      // Default file icon
      return '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14,2 14,8 20,8"/></svg>';
    }

    // Alignment icons
    const alignLeftIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>';
    const alignCenterIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg>';
    const alignRightIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="7" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="7" y2="18"/></svg>';
    const downloadIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
    const deleteIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';

    const FileEmbedExtension = Node.create({
      name: 'fileEmbed',
      group: 'block',
      atom: true,
      draggable: true,

      addAttributes() {
        return {
          id: {
            default: null,
            parseHTML: el => el.getAttribute('data-id'),
            renderHTML: attrs => ({ 'data-id': attrs.id }),
          },
          tempId: {
            default: null,
            parseHTML: el => el.getAttribute('data-temp-id'),
            renderHTML: attrs => ({ 'data-temp-id': attrs.tempId }),
          },
          name: {
            default: 'File',
            parseHTML: el => el.getAttribute('data-name'),
            renderHTML: attrs => ({ 'data-name': attrs.name }),
          },
          mimeType: {
            default: 'application/octet-stream',
            parseHTML: el => el.getAttribute('data-mime-type'),
            renderHTML: attrs => ({ 'data-mime-type': attrs.mimeType }),
          },
          size: {
            default: null,
            parseHTML: el => {
              const size = el.getAttribute('data-size');
              return size ? parseInt(size, 10) : null;
            },
            renderHTML: attrs => ({ 'data-size': attrs.size != null ? String(attrs.size) : '' }),
          },
          url: {
            default: null,
            parseHTML: el => el.getAttribute('data-url'),
            renderHTML: attrs => ({ 'data-url': attrs.url }),
          },
          previewUrl: {
            default: null,
            // Don't persist base64 to HTML (too large)
            parseHTML: () => null,
            renderHTML: () => ({}),
          },
          uploading: {
            default: false,
            parseHTML: el => el.getAttribute('data-uploading') === 'true',
            renderHTML: attrs => ({ 'data-uploading': attrs.uploading ? 'true' : 'false' }),
          },
          error: {
            default: null,
            parseHTML: el => el.getAttribute('data-error'),
            renderHTML: attrs => ({ 'data-error': attrs.error }),
          },
          width: {
            default: null,
            parseHTML: el => {
              const width = el.getAttribute('data-width');
              return width ? parseInt(width, 10) : null;
            },
            renderHTML: attrs => ({ 'data-width': attrs.width != null ? String(attrs.width) : '' }),
          },
          alignment: {
            default: 'left',
            parseHTML: el => el.getAttribute('data-alignment') || 'left',
            renderHTML: attrs => ({ 'data-alignment': attrs.alignment || 'left' }),
          },
        };
      },

      parseHTML() {
        return [{ tag: 'div[data-file-embed]' }];
      },

      renderHTML({ HTMLAttributes }) {
        return ['div', mergeAttributes({ 'data-file-embed': '' }, HTMLAttributes)];
      },

      addNodeView() {
        return ({ node, getPos, editor }) => {
          const attrs = node.attrs;
          const isImage = isImageType(attrs.mimeType);

          // Create wrapper
          const dom = document.createElement('div');
          dom.className = 'file-embed';
          dom.setAttribute('data-file-embed', 'true');

          const wrapper = document.createElement('div');
          wrapper.className = 'file-embed-wrapper';
          wrapper.setAttribute('data-alignment', attrs.alignment || 'left');
          dom.appendChild(wrapper);

          if (isImage) {
            // Image container
            const container = document.createElement('div');
            container.className = 'file-embed-image-container';
            if (attrs.uploading) container.classList.add('uploading');

            // Image
            const img = document.createElement('img');
            img.className = 'file-embed-image';
            img.alt = attrs.name;
            img.draggable = false;
            if (attrs.previewUrl) {
              img.src = attrs.previewUrl;
            } else if (attrs.url) {
              img.src = attrs.url;
            }
            if (attrs.width) {
              img.style.width = attrs.width + 'px';
            }
            container.appendChild(img);

            // Loading/Error overlay
            if (attrs.uploading || attrs.error) {
              const overlay = document.createElement('div');
              overlay.className = 'file-embed-overlay';
              const content = document.createElement('div');
              content.className = 'file-embed-overlay-content';
              if (attrs.uploading) {
                content.innerHTML = '<div class="file-embed-spinner"></div><span style="font-size:13px;color:#64748b">Uploading...</span>';
              } else if (attrs.error) {
                content.innerHTML = '<span class="file-embed-error">Upload failed</span>';
              }
              overlay.appendChild(content);
              container.appendChild(overlay);
            }

            // Toolbar (alignment + actions)
            const toolbar = document.createElement('div');
            toolbar.className = 'file-embed-toolbar';

            // Alignment buttons
            const alignLeft = document.createElement('div');
            alignLeft.className = 'file-embed-toolbar-left';

            const alignments = [
              { value: 'left', icon: alignLeftIcon },
              { value: 'center', icon: alignCenterIcon },
              { value: 'right', icon: alignRightIcon },
            ];
            alignments.forEach(({ value, icon }) => {
              const btn = document.createElement('button');
              btn.className = 'file-embed-btn' + (attrs.alignment === value ? ' active' : '');
              btn.innerHTML = icon;
              btn.title = 'Align ' + value;
              btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const pos = getPos();
                if (typeof pos === 'number') {
                  editor.chain().focus().command(({ tr }) => {
                    tr.setNodeMarkup(pos, null, { ...attrs, alignment: value });
                    return true;
                  }).run();
                }
              });
              alignLeft.appendChild(btn);
            });
            toolbar.appendChild(alignLeft);

            // Right side - name + actions
            const rightSide = document.createElement('div');
            rightSide.className = 'file-embed-toolbar-right';

            const nameSpan = document.createElement('span');
            nameSpan.className = 'file-embed-name';
            nameSpan.textContent = attrs.name;
            rightSide.appendChild(nameSpan);

            // Download button (only if uploaded)
            if (attrs.id && !attrs.uploading && !attrs.error) {
              const dlBtn = document.createElement('button');
              dlBtn.className = 'file-embed-btn';
              dlBtn.innerHTML = downloadIcon;
              dlBtn.title = 'Download';
              dlBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                notifyFileEmbedClick({
                  id: attrs.id,
                  tempId: attrs.tempId,
                  name: attrs.name,
                  mimeType: attrs.mimeType,
                  action: 'download',
                });
              });
              rightSide.appendChild(dlBtn);
            }

            // Delete button
            const delBtn = document.createElement('button');
            delBtn.className = 'file-embed-btn delete';
            delBtn.innerHTML = deleteIcon;
            delBtn.title = 'Remove';
            delBtn.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              const pos = getPos();
              if (typeof pos === 'number') {
                editor.chain().focus().deleteRange({ from: pos, to: pos + node.nodeSize }).run();
              }
            });
            rightSide.appendChild(delBtn);

            toolbar.appendChild(rightSide);
            container.appendChild(toolbar);
            wrapper.appendChild(container);
          } else {
            // Non-image file card
            const card = document.createElement('div');
            card.className = 'file-embed-card';

            // Icon
            const iconDiv = document.createElement('div');
            iconDiv.className = 'file-embed-card-icon';
            if (attrs.uploading) {
              iconDiv.innerHTML = '<div class="file-embed-spinner"></div>';
            } else {
              iconDiv.innerHTML = getFileIconSVG(attrs.mimeType);
            }
            card.appendChild(iconDiv);

            // Info
            const info = document.createElement('div');
            info.className = 'file-embed-card-info';
            const name = document.createElement('div');
            name.className = 'file-embed-card-name';
            name.textContent = attrs.name;
            info.appendChild(name);
            const meta = document.createElement('div');
            meta.className = 'file-embed-card-meta';
            if (attrs.uploading) {
              meta.textContent = 'Uploading...';
            } else if (attrs.error) {
              meta.textContent = attrs.error;
              meta.style.color = '#dc2626';
            } else {
              meta.textContent = formatFileSize(attrs.size);
            }
            info.appendChild(meta);
            card.appendChild(info);

            // Action button
            if (attrs.id && !attrs.uploading && !attrs.error) {
              const actionBtn = document.createElement('button');
              actionBtn.className = 'file-embed-card-action';
              actionBtn.innerHTML = downloadIcon;
              actionBtn.title = 'Download';
              actionBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                notifyFileEmbedClick({
                  id: attrs.id,
                  tempId: attrs.tempId,
                  name: attrs.name,
                  mimeType: attrs.mimeType,
                  action: 'download',
                });
              });
              card.appendChild(actionBtn);
            }

            wrapper.appendChild(card);
          }

          return { dom };
        };
      },
    });

    // Command handler
    function handleCommand(editor, command) {
      switch (command.type) {
        case 'setContent':
          editor.commands.setContent(command.payload.html, false);
          break;
        case 'getContent':
          notifyContentChange(editor.getHTML());
          break;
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
        case 'setHeading':
          editor.chain().focus().toggleHeading({ level: command.payload.level }).run();
          break;
        case 'setParagraph':
          editor.chain().focus().setParagraph().run();
          break;
        case 'setHorizontalRule':
          editor.chain().focus().setHorizontalRule().run();
          break;
        case 'toggleTaskList':
          editor.chain().focus().toggleTaskList().run();
          break;
        case 'insertMention':
          editor.chain().focus().insertContent([
            { type: 'mention', attrs: command.payload },
            { type: 'text', text: ' ' },
          ]).run();
          break;
        case 'insertFileEmbed':
          editor.chain().focus().insertContent({
            type: 'fileEmbed',
            attrs: {
              id: command.payload.id || null,
              tempId: command.payload.tempId || null,
              name: command.payload.name || 'File',
              mimeType: command.payload.mimeType || 'application/octet-stream',
              size: command.payload.size || null,
              url: command.payload.url || null,
              previewUrl: command.payload.previewUrl || null,
              uploading: command.payload.uploading ?? true,
              error: command.payload.error || null,
              width: command.payload.width || null,
              alignment: command.payload.alignment || 'left',
            },
          }).run();
          break;
        case 'updateFileEmbed':
          // Find and update the file embed by tempId
          const { tempId, updates } = command.payload;
          if (tempId) {
            editor.state.doc.descendants((node, pos) => {
              if (node.type.name === 'fileEmbed' && node.attrs.tempId === tempId) {
                editor.chain().focus().command(({ tr }) => {
                  tr.setNodeMarkup(pos, null, { ...node.attrs, ...updates });
                  return true;
                }).run();
                return false; // Stop iteration
              }
            });
          }
          break;
        case 'undo':
          editor.chain().focus().undo().run();
          break;
        case 'redo':
          editor.chain().focus().redo().run();
          break;
      }
    }

    // Initialize editor
    const editor = new Editor({
      element: document.getElementById('editor'),
      extensions: [
        StarterKit.configure({
          heading: { levels: [1, 2, 3] },
          history: { depth: 100 },
        }),
        TaskList,
        TaskItem.configure({
          nested: true,
        }),
        Placeholder.configure({
          placeholder: ({ node }) => {
            // Show "Note title..." for first H1, regular placeholder for others
            if (node.type.name === 'heading' && node.attrs.level === 1) {
              return TITLE_PLACEHOLDER;
            }
            return CONTENT_PLACEHOLDER;
          },
          includeChildren: true,
        }),
        MentionExtension,
        FileEmbedExtension,
      ],
      content: ${escapedContent},
      editable: ${editable},
      autofocus: ${autoFocus ? "'end'" : 'false'},

      editorProps: {
        handlePaste: (view, event) => {
          const items = event.clipboardData?.items;
          if (!items) return false;

          for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (item.type.startsWith('image/')) {
              const file = item.getAsFile();
              if (file) {
                event.preventDefault();
                
                // Generate temp ID
                const tempId = 'temp-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
                
                // Read as base64
                const reader = new FileReader();
                reader.onload = () => {
                  const dataUrl = reader.result;
                  
                  // Insert optimistic embed
                  view.dispatch(view.state.tr.replaceSelectionWith(
                    view.state.schema.nodes.fileEmbed.create({
                      tempId,
                      name: file.name || 'Pasted image',
                      mimeType: file.type,
                      size: file.size,
                      previewUrl: dataUrl,
                      uploading: true,
                      alignment: 'left',
                    })
                  ));
                  
                  // Notify RN to handle upload
                  notifyPasteImage(dataUrl, file.type, tempId);
                };
                reader.readAsDataURL(file);
                
                return true;
              }
            }
          }
          return false;
        },
      },

      onUpdate: ({ editor }) => {
        notifyContentChange(editor.getHTML());
        notifyStateChange(getEditorState(editor));
      },

      onSelectionUpdate: ({ editor }) => {
        notifyStateChange(getEditorState(editor));
      },

      onFocus: () => notifyFocus(),
      onBlur: () => notifyBlur(),

      onCreate: ({ editor }) => {
        // Message listener
        const handler = (event) => {
          try {
            const command = JSON.parse(event.data);
            handleCommand(editor, command);
          } catch (e) {}
        };
        window.addEventListener('message', handler);
        document.addEventListener('message', handler);

        // Store editor globally for debugging
        window.__editor = editor;

        // Notify ready
        notifyReady();
        notifyStateChange(getEditorState(editor));
      },
    });
  </script>
</body>
</html>
`.trim();
}
