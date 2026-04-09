import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Paperclip, ArrowLeft, User, Bot } from 'lucide-react';

interface ChatWindowProps {
  person: any;
  type: 'teacher' | 'student';
  onClose: () => void;
  onBackToPlanning: () => void;
  messages: Message[];
  onMessagesChange: (messages: Message[]) => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'person';
  timestamp: Date;
}

export function ChatWindow({
  person,
  type,
  onClose,
  onBackToPlanning,
  messages,
  onMessagesChange,
}: ChatWindowProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    onMessagesChange([...messages, newMessage]);

    // Simulate response
    setTimeout(() => {
      const response: Message = {
        id: messages.length + 2,
        text: "Message reçu ! Je vous réponds dès que possible.",
        sender: 'person',
        timestamp: new Date(),
      };
      onMessagesChange([...messages, response]);
    }, 1000);

    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden h-[80vh] flex flex-col">
        {/* Header */}
        <div
          className={`px-6 py-4 flex items-center justify-between ${
            type === 'teacher'
              ? 'bg-gradient-to-r from-green-500 to-green-600'
              : 'bg-gradient-to-r from-purple-500 to-purple-600'
          } text-white`}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToPlanning}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div
              className={`w-12 h-12 rounded-full ${person.color} flex items-center justify-center text-white text-xl font-bold border-2 border-white/30`}
            >
              {person.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{person.name}</h2>
              <p className="text-sm text-white/90">
                {type === 'teacher' ? 'Intervenant' : 'Bénéficiaire'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'user'
                    ? 'bg-blue-500'
                    : person.color
                }`}
              >
                {message.sender === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <span className="text-white font-bold">
                    {person.name.charAt(0)}
                  </span>
                )}
              </div>

              <div
                className={`flex flex-col max-w-[70%] ${
                  message.sender === 'user' ? 'items-end' : ''
                }`}
              >
                <div
                  className={`px-4 py-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1 px-2">
                  {message.timestamp.toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="border-t p-4 bg-white">
          <div className="flex gap-2 items-center">
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  console.log('File selected:', e.target.files[0].name);
                }
              }}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Ajouter un fichier"
            >
              <Paperclip className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Écrivez votre message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />

            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
