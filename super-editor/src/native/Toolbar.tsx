/**
 * Toolbar Component
 * Native formatting toolbar for the SuperEditor
 */

import React, { useCallback } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import type { EditorState, EditorCommandType } from './types';

// Icon component type (expects lucide-react-native or similar)
type IconComponent = React.ComponentType<{ size: number; color: string }>;

export interface ToolbarButton {
  id: string;
  command: EditorCommandType;
  payload?: unknown;
  icon: IconComponent;
  isActive?: (state: EditorState) => boolean;
  isDisabled?: (state: EditorState) => boolean;
}

export interface ToolbarComponentProps {
  /** Current editor state */
  state: EditorState;
  /** Execute a command */
  onCommand: (command: EditorCommandType, payload?: unknown) => void;
  /** Container style */
  style?: StyleProp<ViewStyle>;
  /** Custom buttons (overrides default) */
  buttons?: ToolbarButton[];
  /** Icon components from lucide-react-native */
  icons: {
    Bold: IconComponent;
    Italic: IconComponent;
    Strikethrough?: IconComponent;
    Code?: IconComponent;
    Heading1?: IconComponent;
    Heading2?: IconComponent;
    Heading3?: IconComponent;
    List: IconComponent;
    ListOrdered: IconComponent;
    Quote?: IconComponent;
    Undo?: IconComponent;
    Redo?: IconComponent;
  };
  /** Active color */
  activeColor?: string;
  /** Inactive color */
  inactiveColor?: string;
  /** Disabled color */
  disabledColor?: string;
  /** Button size */
  buttonSize?: number;
  /** Icon size */
  iconSize?: number;
  /** Show dividers between button groups */
  showDividers?: boolean;
}

/**
 * Toolbar - Native formatting toolbar
 */
export function Toolbar({
  state,
  onCommand,
  style,
  buttons: customButtons,
  icons,
  activeColor = '#2563eb',
  inactiveColor = '#64748b',
  disabledColor = '#cbd5e1',
  buttonSize = 40,
  iconSize = 20,
  showDividers = true,
}: ToolbarComponentProps) {
  // Build default buttons based on available icons
  const defaultButtons: ToolbarButton[] = [];

  // Text formatting group
  if (icons.Bold) {
    defaultButtons.push({
      id: 'bold',
      command: 'toggleBold',
      icon: icons.Bold,
      isActive: (s) => s.isBold,
    });
  }
  if (icons.Italic) {
    defaultButtons.push({
      id: 'italic',
      command: 'toggleItalic',
      icon: icons.Italic,
      isActive: (s) => s.isItalic,
    });
  }
  if (icons.Strikethrough) {
    defaultButtons.push({
      id: 'strike',
      command: 'toggleStrike',
      icon: icons.Strikethrough,
      isActive: (s) => s.isStrike,
    });
  }
  if (icons.Code) {
    defaultButtons.push({
      id: 'code',
      command: 'toggleCode',
      icon: icons.Code,
      isActive: (s) => s.isCode,
    });
  }

  // Heading group (as separate array for divider)
  const headingButtons: ToolbarButton[] = [];
  if (icons.Heading1) {
    headingButtons.push({
      id: 'h1',
      command: 'setHeading',
      payload: { level: 1 },
      icon: icons.Heading1,
      isActive: (s) => s.headingLevel === 1,
    });
  }
  if (icons.Heading2) {
    headingButtons.push({
      id: 'h2',
      command: 'setHeading',
      payload: { level: 2 },
      icon: icons.Heading2,
      isActive: (s) => s.headingLevel === 2,
    });
  }
  if (icons.Heading3) {
    headingButtons.push({
      id: 'h3',
      command: 'setHeading',
      payload: { level: 3 },
      icon: icons.Heading3,
      isActive: (s) => s.headingLevel === 3,
    });
  }

  // List group
  const listButtons: ToolbarButton[] = [];
  if (icons.List) {
    listButtons.push({
      id: 'bullet',
      command: 'toggleBulletList',
      icon: icons.List,
      isActive: (s) => s.isBulletList,
    });
  }
  if (icons.ListOrdered) {
    listButtons.push({
      id: 'ordered',
      command: 'toggleOrderedList',
      icon: icons.ListOrdered,
      isActive: (s) => s.isOrderedList,
    });
  }
  if (icons.Quote) {
    listButtons.push({
      id: 'quote',
      command: 'toggleBlockquote',
      icon: icons.Quote,
      isActive: (s) => s.isBlockquote,
    });
  }

  // History group
  const historyButtons: ToolbarButton[] = [];
  if (icons.Undo) {
    historyButtons.push({
      id: 'undo',
      command: 'undo',
      icon: icons.Undo,
      isDisabled: (s) => !s.canUndo,
    });
  }
  if (icons.Redo) {
    historyButtons.push({
      id: 'redo',
      command: 'redo',
      icon: icons.Redo,
      isDisabled: (s) => !s.canRedo,
    });
  }

  // Use custom buttons if provided, otherwise build from groups
  const allButtonGroups = customButtons
    ? [customButtons]
    : [defaultButtons, headingButtons, listButtons, historyButtons].filter(
        (g) => g.length > 0
      );

  const handlePress = useCallback(
    (button: ToolbarButton) => {
      onCommand(button.command, button.payload);
    },
    [onCommand]
  );

  const renderButton = (button: ToolbarButton) => {
    const Icon = button.icon;
    const isActive = button.isActive?.(state) ?? false;
    const isDisabled = button.isDisabled?.(state) ?? false;
    const color = isDisabled
      ? disabledColor
      : isActive
        ? activeColor
        : inactiveColor;

    return (
      <TouchableOpacity
        key={button.id}
        style={[
          styles.button,
          { width: buttonSize, height: buttonSize },
          isActive && styles.buttonActive,
        ]}
        onPress={() => handlePress(button)}
        disabled={isDisabled}
        activeOpacity={0.7}
      >
        <Icon size={iconSize} color={color} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="always"
      >
        {allButtonGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.group}>
            {groupIndex > 0 && showDividers && <View style={styles.divider} />}
            {group.map(renderButton)}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8fafc',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  group: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    marginHorizontal: 2,
  },
  buttonActive: {
    backgroundColor: '#e0f2fe',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#cbd5e1',
    marginHorizontal: 6,
  },
});

export default Toolbar;
