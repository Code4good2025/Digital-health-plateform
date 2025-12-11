import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

// Real-time Chat Component with WebSockets
export const ChatComponent = ({ userId, recipientId, userName = 'You' }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [typingStatus, setTypingStatus] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    // Initialize WebSocket connection
    socketRef.current = io('http://localhost:4000', {
      query: { userId, userName }
    });

    socketRef.current.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to chat server');
    });

    socketRef.current.on('disconnect', () => {
      setIsConnected(false);
    });

    socketRef.current.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socketRef.current.on('user_typing', (data) => {
      setTypingStatus(data.userName);
      setTimeout(() => setTypingStatus(''), 2000);
    });

    socketRef.current.on('message_history', (data) => {
      setMessages(data);
    });

    // Request message history
    socketRef.current.emit('load_history', { recipientId });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [userId, recipientId, userName]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);

    // Emit typing status
    if (socketRef.current) {
      socketRef.current.emit('typing', { recipientId, userName });
    }

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || !isConnected) return;

    const message = {
      id: Date.now().toString(),
      senderId: userId,
      senderName: userName,
      recipientId,
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    // Send message via WebSocket
    if (socketRef.current) {
      socketRef.current.emit('send_message', message);
      setMessages((prev) => [...prev, message]);
    }

    setInputValue('');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white p-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">Chat</h3>
          <p className="text-xs text-teal-100">{isConnected ? '🟢 Connected' : '🔴 Disconnected'}</p>
        </div>
        <span className="text-2xl">💬</span>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 text-center">
              <span className="text-4xl mb-2 block">💭</span>
              No messages yet. Start a conversation!
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.senderId === userId ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                message.senderId === userId
                  ? 'bg-teal-500 text-white rounded-br-none'
                  : 'bg-gray-200 text-gray-800 rounded-bl-none'
              }`}
            >
              <p className="break-words">{message.text}</p>
              <p className={`text-xs mt-1 ${
                message.senderId === userId ? 'text-teal-100' : 'text-gray-600'
              }`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {typingStatus && (
          <div className="flex gap-2 items-center text-gray-500 text-sm">
            <span>{typingStatus} is typing</span>
            <span className="flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            disabled={!isConnected}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-gray-100"
            placeholder="Type a message..."
          />
          <button
            type="submit"
            disabled={!isConnected || !inputValue.trim()}
            className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

// Multi-user Chat Room
export const ChatRoomComponent = ({ roomId, userId, userName = 'You' }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io('http://localhost:4000', {
      query: { userId, userName, roomId }
    });

    socketRef.current.on('connect', () => {
      setIsConnected(true);
      socketRef.current.emit('join_room', { roomId, userId, userName });
    });

    socketRef.current.on('disconnect', () => {
      setIsConnected(false);
    });

    socketRef.current.on('room_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socketRef.current.on('users_list', (data) => {
      setOnlineUsers(data);
    });

    socketRef.current.on('user_joined', (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'system',
          text: `${data.userName} joined the chat`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    });

    socketRef.current.on('user_left', (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'system',
          text: `${data.userName} left the chat`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [roomId, userId, userName]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || !isConnected) return;

    const message = {
      id: Date.now().toString(),
      senderId: userId,
      senderName: userName,
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'message'
    };

    if (socketRef.current) {
      socketRef.current.emit('send_room_message', { roomId, ...message });
      setMessages((prev) => [...prev, message]);
    }

    setInputValue('');
  };

  return (
    <div className="flex h-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Users Sidebar */}
      <div className="w-1/4 border-r border-gray-200 flex flex-col bg-gray-50">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800">Online Users ({onlineUsers.length})</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {onlineUsers.map((user) => (
            <div key={user.id} className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-sm text-gray-800">{user.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white p-4">
          <h3 className="font-semibold text-lg">Room Chat</h3>
          <p className="text-xs text-teal-100">{isConnected ? '🟢 Connected' : '🔴 Disconnected'}</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((message) => (
            <div key={message.id}>
              {message.type === 'system' ? (
                <div className="text-center text-gray-500 text-xs">
                  <span className="bg-gray-200 px-3 py-1 rounded-full">{message.text}</span>
                </div>
              ) : (
                <div className={`flex ${message.senderId === userId ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      message.senderId === userId
                        ? 'bg-teal-500 text-white rounded-br-none'
                        : 'bg-gray-200 text-gray-800 rounded-bl-none'
                    }`}
                  >
                    {message.senderId !== userId && (
                      <p className="text-xs font-semibold opacity-75 mb-1">{message.senderName}</p>
                    )}
                    <p className="break-words">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.senderId === userId ? 'text-teal-100' : 'text-gray-600'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-4 bg-white">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={!isConnected}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-gray-100"
              placeholder="Type a message..."
            />
            <button
              type="submit"
              disabled={!isConnected || !inputValue.trim()}
              className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatComponent;
