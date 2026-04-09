import React from 'react';
import { Calendar, CalendarDays, CalendarRange } from 'lucide-react';

interface ViewToggleProps {
  view: 'day' | 'week' | 'month';
  onViewChange: (view: 'day' | 'week' | 'month') => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border">
      <button
        onClick={() => onViewChange('day')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          view === 'day'
            ? 'bg-blue-500 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <Calendar className="w-4 h-4" />
        Jour
      </button>
      <button
        onClick={() => onViewChange('week')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          view === 'week'
            ? 'bg-blue-500 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <CalendarDays className="w-4 h-4" />
        Semaine
      </button>
      <button
        onClick={() => onViewChange('month')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          view === 'month'
            ? 'bg-blue-500 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <CalendarRange className="w-4 h-4" />
        Mois
      </button>
    </div>
  );
}
