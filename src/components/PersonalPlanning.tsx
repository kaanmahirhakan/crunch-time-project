import React from 'react';
import { X, Calendar, MessageCircle, User, Clock } from 'lucide-react';

interface PersonalPlanningProps {
  person: any;
  type: 'teacher' | 'student';
  appointments: any[];
  onClose: () => void;
  onChatClick: () => void;
}

export function PersonalPlanning({
  person,
  type,
  appointments,
  onClose,
  onChatClick,
}: PersonalPlanningProps) {
  const personAppointments = appointments
    .filter((apt) =>
      type === 'teacher'
        ? apt.teacherId === person.id
        : apt.studentId === person.id
    )
    .sort((a, b) => a.date.getTime() - b.date.getTime() || a.startHour - b.startHour);

  const upcomingAppointments = personAppointments.filter(
    (apt) => apt.date >= new Date()
  );
  const pastAppointments = personAppointments.filter(
    (apt) => apt.date < new Date()
  );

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
            type === 'teacher'
              ? 'bg-gradient-to-r from-blue-500 to-blue-600'
              : 'bg-gradient-to-r from-pink-500 to-pink-600'
          } text-white`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-full ${person.color} flex items-center justify-center text-white text-2xl font-bold border-4 border-white/30`}
            >
              {person.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{person.name}</h2>
              <p className="text-sm text-white/90">
                {type === 'teacher' ? 'Intervenant' : 'Bénéficiaire'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onChatClick}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Discuter
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">
                {personAppointments.length}
              </div>
              <div className="text-sm text-blue-700">Total RDV</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">
                {upcomingAppointments.length}
              </div>
              <div className="text-sm text-green-700">À venir</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-600">
                {pastAppointments.length}
              </div>
              <div className="text-sm text-gray-700">Passés</div>
            </div>
          </div>

          {/* Upcoming Appointments */}
          {upcomingAppointments.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Rendez-vous à venir
              </h3>
              <div className="space-y-3">
                {upcomingAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 border-2 border-blue-200 bg-blue-50/50 rounded-xl"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {formatDate(apt.date)}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Clock className="w-4 h-4" />
                          {apt.startHour.toString().padStart(2, '0')}:00 -{' '}
                          {apt.endHour.toString().padStart(2, '0')}:00
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-white text-sm font-medium ${apt.teacherColor}`}>
                        {apt.besoinLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <User className="w-4 h-4" />
                      {type === 'teacher' ? (
                        <span>avec {apt.studentName}</span>
                      ) : (
                        <span>avec {apt.teacherName}</span>
                      )}
                    </div>
                    {apt.notes && (
                      <p className="mt-2 text-sm text-gray-600 italic">
                        {apt.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Past Appointments */}
          {pastAppointments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Rendez-vous passés
              </h3>
              <div className="space-y-3">
                {pastAppointments.slice(0, 5).map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 border border-gray-200 bg-gray-50 rounded-xl opacity-75"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-gray-700">
                          {formatDate(apt.date)}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                          <Clock className="w-4 h-4" />
                          {apt.startHour.toString().padStart(2, '0')}:00 -{' '}
                          {apt.endHour.toString().padStart(2, '0')}:00
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-700">
                        {apt.besoinLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {personAppointments.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Aucun rendez-vous</p>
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
