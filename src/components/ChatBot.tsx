import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, User, Bot } from 'lucide-react';

interface Person {
  id: number;
  name: string;
  type: 'teacher' | 'student';
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  mentions?: Person[];
}

interface ChatBotProps {
  teachers: Person[];
  students: Person[];
  messages: Message[];
  onMessagesChange: (messages: Message[]) => void;
}

export function ChatBot({ teachers, students, messages, onMessagesChange }: ChatBotProps) {
  const [input, setInput] = useState('');
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const [cursorPosition, setCursorPosition] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allPersons = [
    ...teachers.map(t => ({ ...t, type: 'teacher' as const })),
    ...students.map(s => ({ ...s, type: 'student' as const }))
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const cursor = e.target.selectionStart;
    setInput(value);
    setCursorPosition(cursor);

    // Check for @ mention
    const textBeforeCursor = value.substring(0, cursor);
    const lastAtIndex = textBeforeCursor.lastIndexOf('@');
    
    if (lastAtIndex !== -1 && lastAtIndex === cursor - 1) {
      setShowMentions(true);
      setMentionQuery('');
    } else if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1);
      if (!query.includes(' ')) {
        setShowMentions(true);
        setMentionQuery(query);
      } else {
        setShowMentions(false);
      }
    } else {
      setShowMentions(false);
    }
  };

  const insertMention = (person: Person) => {
    const textBeforeCursor = input.substring(0, cursorPosition);
    const textAfterCursor = input.substring(cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf('@');
    
    const newText = 
      input.substring(0, lastAtIndex) + 
      `@${person.name} ` + 
      textAfterCursor;
    
    setInput(newText);
    setShowMentions(false);
    inputRef.current?.focus();
  };

  const filteredPersons = allPersons.filter(person =>
    person.name.toLowerCase().includes(mentionQuery.toLowerCase())
  );

  const handleSend = () => {
    if (!input.trim()) return;

    const mentionedPersons: Person[] = [];
    const mentionRegex = /@(\w+(?:\s+\w+)*)/g;
    let match;

    while ((match = mentionRegex.exec(input)) !== null) {
      const mentionedName = match[1];
      const person = allPersons.find(p => 
        p.name.toLowerCase().includes(mentionedName.toLowerCase())
      );
      if (person) {
        mentionedPersons.push(person);
      }
    }

    const newMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
      mentions: mentionedPersons.length > 0 ? mentionedPersons : undefined
    };

    onMessagesChange([...messages, newMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: mentionedPersons.length > 0
          ? `J'ai bien noté votre message concernant ${mentionedPersons.map(p => p.name).join(', ')}. Comment puis-je vous aider ?`
          : "Message reçu ! Comment puis-je vous aider ?",
        sender: 'bot',
        timestamp: new Date()
      };
      onMessagesChange([...messages, botResponse]);
    }, 500);

    setInput('');
    setShowMentions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border-t-2 border-blue-200">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5" />
          <h3 className="font-semibold">Assistant de Planning</h3>
        </div>
        <p className="text-xs text-blue-100 mt-1">
          Utilisez @ pour mentionner un intervenant ou bénéficiaire
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.sender === 'user' ? 'bg-blue-500' : 'bg-gray-300'
            }`}>
              {message.sender === 'user' ? (
                <User className="w-4 h-4 text-white" />
              ) : (
                <Bot className="w-4 h-4 text-gray-700" />
              )}
            </div>
            
            <div className={`flex flex-col max-w-[70%] ${message.sender === 'user' ? 'items-end' : ''}`}>
              <div className={`px-4 py-2 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                {message.mentions && message.mentions.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {message.mentions.map((person, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-0.5 rounded ${
                          message.sender === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {person.type === 'teacher' ? '👨‍🏫' : '🎓'} {person.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-xs text-gray-500 mt-1 px-1">
                {message.timestamp.toLocaleTimeString('fr-FR', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Mention suggestions */}
      {showMentions && filteredPersons.length > 0 && (
        <div className="border-t bg-white max-h-40 overflow-y-auto">
          {filteredPersons.slice(0, 5).map((person) => (
            <button
              key={person.id}
              onClick={() => insertMention(person)}
              className="w-full px-4 py-2 hover:bg-blue-50 text-left flex items-center gap-2"
            >
              <span className="text-lg">
                {person.type === 'teacher' ? '👨‍🏫' : '🎓'}
              </span>
              <span className="font-medium">{person.name}</span>
              <span className="text-xs text-gray-500">
                ({person.type === 'teacher' ? 'Intervenant' : 'Bénéficiaire'})
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Input area */}
      <div className="border-t p-4 bg-gray-50">
        <div className="flex gap-2 items-end">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                // Handle file upload
                console.log('File selected:', e.target.files[0].name);
              }
            }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
            title="Ajouter un fichier"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Tapez @ pour mentionner une personne..."
              className="w-full px-4 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={1}
              style={{ minHeight: '42px', maxHeight: '120px' }}
            />
          </div>
          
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
  );
}
