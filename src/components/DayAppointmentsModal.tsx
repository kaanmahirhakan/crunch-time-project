import React from 'react';
import { X, Calendar, Clock, User, MessageCircle, Trash2 } from 'lucide-react';

interface DayAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: Date | null;
  appointments: any[];
  teachers: any[];
  students: any[];
  onDeleteAppointment: (id: number) => void;
  onScheduleClick: (personId: number, type: 'teacher' | 'student') => void;
  onChatClick: (personId: number, type: 'teacher' | 'student') => void;
}

export function DayAppointmentsModal({
  isOpen,
  onClose,
  date,
  appointments,
  teachers,
  students,
  onDeleteAppointment,
  onScheduleClick,
  onChatClick,
}: DayAppointmentsModalProps) {
  if (!isOpen || !date) return null;

  const dayAppointments = appointments
    .filter((apt) => apt.date.toDateString() === date.toDateString())
    .sort((a, b) => a.startHour - b.startHour);

  const isToday = date.toDateString() === new Date().toDateString();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div
          className={`px-6 py-4 flex items-center justify-between ${
            isToday
              ? 'bg-gradient-to-r from-green-500 to-emerald-600'
              : 'bg-gradient-to-r from-blue-500 to-blue-600'
          } text-white`}
        >
          <div>
            <h2 className="text-xl font-semibold capitalize">
              {formatDate(date)}
            </h2>
            <p className="text-sm text-white/90">
              {dayAppointments.length} rendez-vous
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {dayAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">
                Aucun rendez-vous prévu pour cette journée
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {dayAppointments.map((apt) => {
                const teacher = teachers.find((t) => t.id === apt.teacherId);
                const student = students.find((s) => s.id === apt.studentId);

                return (
                  <div
                    key={apt.id}
                    className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 font-mono text-lg font-bold text-gray-800">
                          <Clock className="w-5 h-5 text-gray-500" />
                          {apt.startHour.toString().padStart(2, '0')}:00 -{' '}
                          {apt.endHour.toString().padStart(2, '0')}:00
                        </div>
                        <span className={`px-3 py-1 rounded-lg text-white text-sm font-medium ${apt.teacherColor}`}>
                          {apt.besoinLabel}
                        </span>
                      </div>
                      <button
                        onClick={() => onDeleteAppointment(apt.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-3">
                      {/* Intervenant */}
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full ${apt.teacherColor} flex items-center justify-center text-white font-bold`}
                        >
                          {apt.teacherName.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">Intervenant</p>
                          <p className="font-medium text-gray-900">
                            {apt.teacherName}
                          </p>
                        </div>
                      </div>

                      {/* Bénéficiaire */}
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full ${apt.studentColor} flex items-center justify-center text-white font-bold`}
                        >
                          {apt.studentName.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">Bénéficiaire</p>
                          <p className="font-medium text-gray-900">
                            {apt.studentName}
                          </p>
                        </div>
                      </div>
                    </div>

                    {apt.notes && (
                      <div className="p-3 bg-amber-50 rounded-lg text-sm text-amber-900 mb-3">
                        {apt.notes}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => onScheduleClick(apt.teacherId, 'teacher')}
                        className="flex-1 flex items-center justify-center gap-2 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Calendar className="w-4 h-4" /> Planning intervenant
                      </button>
                      <button
                        onClick={() => onChatClick(apt.teacherId, 'teacher')}
                        className="flex-1 flex items-center justify-center gap-2 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-sm font-medium"
                      >
                        <MessageCircle className="w-4 h-4" /> Discuter
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg font-medium transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
