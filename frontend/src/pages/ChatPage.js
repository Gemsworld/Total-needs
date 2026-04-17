import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../App';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import Navbar from '../components/Navbar';
import { Send, Wifi, WifiOff } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const WS_URL = BACKEND_URL.replace('https://', 'wss://').replace('http://', 'ws://');

export default function ChatPage() {
  const { userId: otherUserId } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [otherUser, setOtherUser] = useState(null);
  const [sending, setSending] = useState(false);
  const [connected, setConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const wsRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch initial messages via HTTP
  const fetchMessages = useCallback(async () => {
    try {
      const response = await axios.get(`${API}/messages/${otherUserId}`, { withCredentials: true });
      setMessages(response.data);
      
      if (response.data.length > 0) {
        const otherMsg = response.data.find(m => m.sender_id === otherUserId);
        if (otherMsg) {
          setOtherUser({ name: otherMsg.sender_name });
        }
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  }, [otherUserId]);

  // WebSocket connection
  const connectWebSocket = useCallback(() => {
    if (!user) return;

    // Get session token from cookie
    const getSessionToken = async () => {
      try {
        const response = await axios.get(`${API}/auth/me`, { withCredentials: true });
        return response.config?.headers?.Authorization?.split(' ')[1] || null;
      } catch (err) {
        console.debug('Session token not available:', err.message);
        return null;
      }
    };

    // For now, we'll use HTTP polling as WebSocket requires token in query
    // The WebSocket is available at /ws/{user_id}?token={session_token}
    // Since we can't easily get the session token client-side, we'll use polling
    
    const pollInterval = setInterval(async () => {
      if (document.visibilityState === 'visible') {
        await fetchMessages();
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [user, fetchMessages]);

  useEffect(() => {
    fetchMessages();
    const cleanup = connectWebSocket();
    return () => {
      if (cleanup) cleanup();
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [otherUserId, fetchMessages, connectWebSocket]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !user) return;

    setSending(true);
    try {
      const response = await axios.post(
        `${API}/messages`,
        {
          receiver_id: otherUserId,
          content: newMessage.trim()
        },
        { withCredentials: true }
      );
      
      // Add message to local state immediately
      setMessages(prev => [...prev, response.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleTyping = () => {
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set typing indicator timeout
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 3000);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[400px]">
          <p>Please login to access chat</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        <div className="bg-card rounded-xl border border-border shadow-sm h-[calc(100vh-200px)] flex flex-col">
          {/* Header */}
          <div className="border-b border-border p-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold" data-testid="chat-header">
                Chat {otherUser ? `with ${otherUser.name}` : ''}
              </h2>
              {isTyping && (
                <p className="text-sm text-muted-foreground animate-pulse">typing...</p>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {connected ? (
                <div className="flex items-center text-success text-sm">
                  <Wifi className="w-4 h-4 mr-1" />
                  <span>Connected</span>
                </div>
              ) : (
                <div className="flex items-center text-muted-foreground text-sm">
                  <WifiOff className="w-4 h-4 mr-1" />
                  <span>Polling</span>
                </div>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" data-testid="messages-container">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <p>No messages yet. Start the conversation!</p>
              </div>
            ) : (
              messages.map((message, index) => {
                const isOwn = message.sender_id === user.user_id;
                return (
                  <div
                    key={message.message_id || index}
                    className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                    data-testid={`message-${index}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                        isOwn
                          ? 'bg-primary text-white rounded-br-md'
                          : 'bg-secondary text-foreground rounded-bl-md'
                      }`}
                    >
                      {!isOwn && (
                        <p className="text-xs font-semibold mb-1 opacity-70">{message.sender_name}</p>
                      )}
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <div className={`flex items-center justify-end mt-1 space-x-1 ${isOwn ? 'text-white/70' : 'text-muted-foreground'}`}>
                        <p className="text-xs">
                          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        {isOwn && message.read && (
                          <span className="text-xs">✓✓</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4">
            <div className="flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => {
                  setNewMessage(e.target.value);
                  handleTyping();
                }}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 h-12 rounded-xl"
                data-testid="message-input"
                disabled={sending}
              />
              <Button
                onClick={sendMessage}
                disabled={!newMessage.trim() || sending}
                className="h-12 px-6 bg-primary hover:bg-primary/90 rounded-xl"
                data-testid="send-message-button"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
