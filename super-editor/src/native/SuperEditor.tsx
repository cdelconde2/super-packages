/**
 * SuperEditor Component
 * WebView-based rich text editor using TipTap
 */

import React, {
  forwardRef,
  useImperativeHandle,
  useCallback,
  useMemo,
} from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Platform,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { useEditor } from './useEditor';
import { generateEditorHTML } from '../web/editor-html';
import type {
  SuperEditorProps,
  SuperEditorRef,
  MentionStyleConfig,
} from './types';

export interface SuperEditorComponentProps extends SuperEditorProps {
  /** Container style */
  style?: StyleProp<ViewStyle>;
  /** WebView style */
  webViewStyle?: StyleProp<ViewStyle>;
  /** Show loading indicator while editor initializes */
  showLoadingIndicator?: boolean;
  /** Loading indicator color */
  loadingIndicatorColor?: string;
}

/**
 * SuperEditor - A WebView-based rich text editor
 */
export const SuperEditor = forwardRef<SuperEditorRef, SuperEditorComponentProps>(
  (props, ref) => {
    const {
      initialContent = '',
      onContentChange,
      onStateChange,
      onMentionClick,
      onFileEmbedAction,
      onPasteImage,
      onFocus,
      onBlur,
      onReady,
      editorStyles,
      mentionStyles,
      placeholder = 'Start writing...',
      titlePlaceholder = 'Note title...',
      editable = true,
      autoFocus = false,
      style,
      webViewStyle,
      showLoadingIndicator = true,
      loadingIndicatorColor = '#3b82f6',
    } = props;

    // Use the editor hook
    const editor = useEditor({
      initialContent,
      onContentChange,
      onStateChange,
      onMentionClick,
      onFileEmbedAction,
      onPasteImage,
      onFocus,
      onBlur,
      onReady,
      mentionStyles,
    });

    // Expose ref methods
    useImperativeHandle(ref, () => editor.getRef(), [editor]);

    // Generate HTML with config
    const html = useMemo(() => {
      return generateEditorHTML({
        initialContent,
        placeholder,
        titlePlaceholder,
        editable,
        autoFocus,
        mentionStyles,
        customStyles: editorStyles,
      });
    }, [initialContent, placeholder, titlePlaceholder, editable, autoFocus, mentionStyles, editorStyles]);

    // Handle WebView messages
    const handleMessage = useCallback((event: WebViewMessageEvent) => {
      editor.handleMessage(event);
    }, [editor.handleMessage]);

    return (
      <View style={[styles.container, style]}>
        {showLoadingIndicator && !editor.isReady && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={loadingIndicatorColor} />
          </View>
        )}
        <WebView
          ref={editor.webViewRef}
          source={{ html }}
          style={[
            styles.webView,
            !editor.isReady && styles.hidden,
            webViewStyle,
          ]}
          onMessage={handleMessage}
          originWhitelist={['*']}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={false}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          bounces={true}
          scrollEnabled={true}
          keyboardDisplayRequiresUserAction={false}
          hideKeyboardAccessoryView={true}
          automaticallyAdjustContentInsets={false}
          contentInsetAdjustmentBehavior="never"
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          allowsFullscreenVideo={false}
          // iOS specific
          allowsBackForwardNavigationGestures={false}
          // Android specific
          overScrollMode="never"
          nestedScrollEnabled={true}
          textZoom={100}
          // Security
          allowFileAccess={false}
          allowUniversalAccessFromFileURLs={false}
          mixedContentMode="compatibility"
          // Disable links opening in browser
          onShouldStartLoadWithRequest={(request) => {
            // Only allow the initial HTML load
            return request.url.startsWith('data:') || request.url === 'about:blank';
          }}
        />
      </View>
    );
  }
);

SuperEditor.displayName = 'SuperEditor';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  webView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  hidden: {
    opacity: 0,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    zIndex: 10,
  },
});

export default SuperEditor;
