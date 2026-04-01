// Chat Screen - Real-time messaging
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import io from 'socket.io-client';
import { COLORS, SPACING, FONT_SIZES, API_URL } from '../config';
import { useAuth } from '../hooks/useAuth';

const Icon = MaterialCommunityIcons;
const SOCKET_URL = API_URL.replace('/api', '');

export default function ChatScreen({ navigation, route }) {
  const { vendorId, vendorName, conversationId: existingConversationId } = route.params || {};
  const { user, token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [conversationId, setConversationId] = useState(existingConversationId);
  const socketRef = useRef(null);
  const flatListRef = useRef(null);

  useEffect(() => {
    // Set navigation title
    navigation.setOptions({
      title: vendorName || 'Chat',
    });

    initializeSocket();
    
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const initializeSocket = () => {
    socketRef.current = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: { token },
    });

    socketRef.current.on('connect', () => {
      console.log('Socket connected');
      if (conversationId) {
        socketRef.current.emit('join_conversation', { conversation_id: conversationId });
        loadMessages();
      } else if (vendorId) {
        // Start new conversation
        socketRef.current.emit('start_conversation', { 
          vendor_id: vendorId,
          user_id: user?.user_id,
        });
      }
      setLoading(false);
    });

    socketRef.current.on('conversation_started', (data) => {
      setConversationId(data.conversation_id);
      setMessages(data.messages || []);
    });

    socketRef.current.on('new_message', (message) => {
      setMessages((prev) => [...prev, message]);
      scrollToBottom();
    });

    socketRef.current.on('messages_loaded', (data) => {
      setMessages(data.messages || []);
      scrollToBottom();
    });

    socketRef.current.on('error', (error) => {
      console.error('Socket error:', error);
    });
  };

  const loadMessages = () => {
    if (conversationId && socketRef.current) {
      socketRef.current.emit('get_messages', { conversation_id: conversationId });
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || sending) return;

    setSending(true);
    const messageData = {
      conversation_id: conversationId,
      vendor_id: vendorId,
      text: newMessage.trim(),
      sender_id: user?.user_id,
      sender_name: user?.name,
    };

    socketRef.current.emit('send_message', messageData);
    setNewMessage('');
    setSending(false);
  };

  const scrollToBottom = () => {
    if (flatListRef.current && messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = ({ item }) => {
    const isOwnMessage = item.sender_id === user?.user_id;

    return (
      <View style={[
        styles.messageBubble,
        isOwnMessage ? styles.ownMessage : styles.otherMessage,
      ]}>
        {!isOwnMessage && (
          <Text style={styles.senderName}>{item.sender_name || 'Vendor'}</Text>
        )}
        <Text style={[
          styles.messageText,
          isOwnMessage ? styles.ownMessageText : styles.otherMessageText,
        ]}>
          {item.text}
        </Text>
        <Text style={[
          styles.messageTime,
          isOwnMessage ? styles.ownMessageTime : styles.otherMessageTime,
        ]}>
          {formatTime(item.timestamp || item.created_at)}
        </Text>
      </View>
    );
  };

  const renderEmptyChat = () => (
    <View style={styles.emptyChat}>
      <Icon name="chat-outline" size={64} color={COLORS.gray[300]} />
      <Text style={styles.emptyChatText}>Start a conversation!</Text>
      <Text style={styles.emptyChatSubtext}>
        Send a message to begin chatting with {vendorName || 'this vendor'}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Connecting...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item, index) => item.id || `msg-${index}`}
          contentContainerStyle={styles.messagesList}
          ListEmptyComponent={renderEmptyChat}
          onContentSizeChange={scrollToBottom}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={newMessage}
            onChangeText={setNewMessage}
            placeholder="Type a message..."
            placeholderTextColor={COLORS.gray[400]}
            multiline
            maxLength={1000}
          />
          <TouchableOpacity 
            style={[
              styles.sendButton,
              (!newMessage.trim() || sending) && styles.sendButtonDisabled,
            ]}
            onPress={sendMessage}
            disabled={!newMessage.trim() || sending}
          >
            <Icon 
              name="send" 
              size={20} 
              color={newMessage.trim() && !sending ? COLORS.white : COLORS.gray[400]} 
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray[50],
  },
  keyboardView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[500],
  },
  messagesList: {
    padding: SPACING.md,
    flexGrow: 1,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.sm,
  },
  ownMessage: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
  },
  senderName: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.gray[600],
    marginBottom: 4,
  },
  messageText: {
    fontSize: FONT_SIZES.base,
    lineHeight: 22,
  },
  ownMessageText: {
    color: COLORS.white,
  },
  otherMessageText: {
    color: COLORS.gray[800],
  },
  messageTime: {
    fontSize: FONT_SIZES.xs,
    marginTop: 4,
  },
  ownMessageTime: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'right',
  },
  otherMessageTime: {
    color: COLORS.gray[400],
  },
  emptyChat: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING['2xl'],
  },
  emptyChatText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.gray[600],
  },
  emptyChatSubtext: {
    marginTop: SPACING.xs,
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[400],
    textAlign: 'center',
    paddingHorizontal: SPACING.xl,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  textInput: {
    flex: 1,
    backgroundColor: COLORS.gray[100],
    borderRadius: 20,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZES.base,
    maxHeight: 100,
    color: COLORS.gray[800],
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.gray[200],
  },
});
