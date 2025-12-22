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
        case 'insertMention':
          editor.chain().focus().insertContent([
            { type: 'mention', attrs: command.payload },
            { type: 'text', text: ' ' },
          ]).run();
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
      ],
      content: ${escapedContent},
      editable: ${editable},
      autofocus: ${autoFocus ? "'end'" : 'false'},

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
