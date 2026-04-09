import React from 'react';
import { Users, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';

interface ControlBarProps {
  showTeachers: boolean;
  showStudents: boolean;
  onToggleTeachers: () => void;
  onToggleStudents: () => void;
}

export function ControlBar({
  showTeachers,
  showStudents,
  onToggleTeachers,
  onToggleStudents
}: ControlBarProps) {
  return (
    <div className="flex flex-col items-center gap-6 bg-gradient-to-b from-blue-600 to-blue-700 text-white p-4 rounded-lg shadow-lg">
      {/* Toggle Teachers */}
      <button
        onClick={onToggleTeachers}
        className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/10 transition-colors group"
        title={showTeachers ? "Masquer les intervenants" : "Afficher les intervenants"}
      >
        <div className="relative">
          <Users className="w-6 h-6" />
          {showTeachers ? (
            <ChevronLeft className="w-3 h-3 absolute -right-1 -bottom-1 bg-green-500 rounded-full p-0.5" />
          ) : (
            <ChevronRight className="w-3 h-3 absolute -right-1 -bottom-1 bg-red-500 rounded-full p-0.5" />
          )}
        </div>
        <span className="text-xs font-medium">Intervenants</span>
      </button>

      <div className="w-full h-px bg-white/20" />

      {/* Toggle Students */}
      <button
        onClick={onToggleStudents}
        className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/10 transition-colors group"
        title={showStudents ? "Masquer les bénéficiaires" : "Afficher les bénéficiaires"}
      >
        <div className="relative">
          <GraduationCap className="w-6 h-6" />
          {showStudents ? (
            <ChevronRight className="w-3 h-3 absolute -right-1 -bottom-1 bg-green-500 rounded-full p-0.5" />
          ) : (
            <ChevronLeft className="w-3 h-3 absolute -right-1 -bottom-1 bg-red-500 rounded-full p-0.5" />
          )}
        </div>
        <span className="text-xs font-medium">Bénéficiaires</span>
      </button>
    </div>
  );
}
