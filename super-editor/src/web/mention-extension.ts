/**
 * Custom Mention Extension for TipTap
 * Renders mentions as styled pills that are clickable
 */

import { mergeAttributes, Node } from '@tiptap/core';
import { notifyMentionClick } from './bridge';

export interface MentionOptions {
  HTMLAttributes: Record<string, unknown>;
  renderLabel: (props: { node: { attrs: MentionAttributes } }) => string;
}

export interface MentionAttributes {
  id: string | null;
  type: string;
  label: string | null;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    mention: {
      /**
       * Insert a mention node
       */
      insertMention: (attrs: { id: string; type: string; label: string }) => ReturnType;
    };
  }
}

export const MentionExtension = Node.create<MentionOptions>({
  name: 'mention',
  group: 'inline',
  inline: true,
  selectable: true,
  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
      renderLabel: ({ node }) => `@${node.attrs.label || 'unknown'}`,
    };
  },

  addAttributes() {
    return {
      id: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-id'),
        renderHTML: (attributes) => ({
          'data-id': attributes.id,
        }),
      },
      type: {
        default: 'note',
        parseHTML: (element) => element.getAttribute('data-type') || 'note',
        renderHTML: (attributes) => ({
          'data-type': attributes.type,
        }),
      },
      label: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-label'),
        renderHTML: (attributes) => ({
          'data-label': attributes.label,
        }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-mention]',
      },
      {
        // Also parse the legacy anchor format
        tag: 'a[data-mention]',
      },
    ];
  },

  renderHTML({ node, HTMLAttributes }) {
    const label = this.options.renderLabel({ node });
    
    return [
      'span',
      mergeAttributes(
        {
          'data-mention': '',
          class: 'mention',
        },
        this.options.HTMLAttributes,
        HTMLAttributes
      ),
      label,
    ];
  },

  addCommands() {
    return {
      insertMention:
        (attrs) =>
        ({ chain }) => {
          return chain()
            .insertContent([
              {
                type: this.name,
                attrs,
              },
              {
                type: 'text',
                text: ' ',
              },
            ])
            .run();
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      Backspace: () =>
        this.editor.commands.command(({ tr, state }) => {
          let isMention = false;
          const { selection } = state;
          const { empty, anchor } = selection;

          if (!empty) {
            return false;
          }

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

  // Add click handler via NodeView
  addNodeView() {
    return ({ node, HTMLAttributes }) => {
      const dom = document.createElement('span');
      
      // Set attributes
      dom.setAttribute('data-mention', '');
      dom.setAttribute('data-id', node.attrs.id || '');
      dom.setAttribute('data-type', node.attrs.type || 'note');
      dom.setAttribute('data-label', node.attrs.label || '');
      dom.className = 'mention';
      dom.textContent = `@${node.attrs.label || 'unknown'}`;

      // Copy additional attributes
      for (const [key, value] of Object.entries(HTMLAttributes)) {
        if (typeof value === 'string' && !key.startsWith('data-')) {
          dom.setAttribute(key, value);
        }
      }

      // Click handler - notify React Native
      dom.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        notifyMentionClick(
          node.attrs.id || '',
          node.attrs.type || 'note',
          node.attrs.label || ''
        );
      });

      // Touch handler for mobile
      dom.addEventListener('touchend', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        notifyMentionClick(
          node.attrs.id || '',
          node.attrs.type || 'note',
          node.attrs.label || ''
        );
      });

      return { dom };
    };
  },
});
