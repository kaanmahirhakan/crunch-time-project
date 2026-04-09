import React from 'react';
import { Calendar, MessageCircle, Circle } from 'lucide-react';

interface Person {
  id: number;
  name: string;
  status: 'available' | 'busy' | 'partially';
  color: string;
}

interface PersonListProps {
  type: 'teacher' | 'student';
  persons: Person[];
  onScheduleClick: (personId: number) => void;
  onChatClick: (personId: number) => void;
}

export function PersonList({ type, persons, onScheduleClick, onChatClick }: PersonListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-green-500';
      case 'busy':
        return 'text-red-500';
      case 'partially':
        return 'text-yellow-500';
      default:
        return 'text-gray-500';
    }
  };

  const title = type === 'teacher' ? 'Intervenants' : 'Bénéficiaires';

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-blue-100">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-xs text-gray-600 mt-1">{persons.length} personne(s)</p>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {persons.map((person) => (
          <div
            key={person.id}
            className="border-b p-3 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2 flex-1">
                <Circle
                  className={`w-2 h-2 fill-current ${getStatusColor(person.status)}`}
                />
                <span className="font-medium text-gray-900">{person.name}</span>
              </div>
              <div className={`w-3 h-3 rounded-full ${person.color}`} />
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => onScheduleClick(person.id)}
                className="flex items-center gap-1 text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors"
              >
                <Calendar className="w-3 h-3" />
                Planning
              </button>
              <button
                onClick={() => onChatClick(person.id)}
                className="flex items-center gap-1 text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                <MessageCircle className="w-3 h-3" />
                Chat
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
