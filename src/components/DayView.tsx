import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Appointment {
  id: number;
  teacherId: number;
  studentId: number;
  teacherName: string;
  studentName: string;
  date: Date;
  startHour: number;
  endHour: number;
  teacherColor: string;
  studentColor: string;
}

interface DayViewProps {
  appointments: Appointment[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  showTeachers: boolean;
  showStudents: boolean;
  onAppointmentClick?: (appointment: Appointment) => void;
}

export function DayView({ 
  appointments, 
  currentDate, 
  onDateChange,
  showTeachers,
  showStudents,
  onAppointmentClick 
}: DayViewProps) {
  const hours = Array.from({ length: 14 }, (_, i) => i + 8); // 8:00 to 21:00

  const getAppointmentsForHour = (hour: number) => {
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate.toDateString() === currentDate.toDateString() &&
             apt.startHour === hour;
    });
  };

  const handlePrevDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const handleNextDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  const isToday = currentDate.toDateString() === new Date().toDateString();

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={handlePrevDay}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h2 className={`text-lg font-semibold ${isToday ? 'text-blue-600' : ''}`}>
            {currentDate.toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric' 
            })}
          </h2>
          {isToday && (
            <span className="text-xs text-blue-600 font-medium">Aujourd'hui</span>
          )}
        </div>
        <button
          onClick={handleNextDay}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Time slots */}
      <div className="flex-1 overflow-auto">
        {hours.map((hour) => {
          const hourAppointments = getAppointmentsForHour(hour);
          
          return (
            <div key={hour} className="border-b" style={{ minHeight: '100px' }}>
              <div className="flex h-full">
                {/* Time label */}
                <div className="w-20 p-4 bg-gray-50 border-r text-sm font-medium text-gray-600">
                  {hour}:00
                </div>

                {/* Appointments area */}
                <div className="flex-1 p-2">
                  <div className="flex gap-4 h-full">
                    {/* Left side - Teachers */}
                    {showTeachers && (
                      <div className="flex-1">
                        <div className="text-xs font-medium text-gray-500 mb-2">Intervenants</div>
                        <div className="space-y-2">
                          {hourAppointments.map((apt) => (
                            <button
                              key={`t-${apt.id}`}
                              onClick={() => onAppointmentClick?.(apt)}
                              className={`w-full ${apt.teacherColor} text-white p-3 rounded-lg hover:opacity-80 transition-opacity text-left shadow-sm`}
                            >
                              <div className="font-semibold">{apt.teacherName}</div>
                              <div className="text-sm opacity-90 mt-1">avec {apt.studentName}</div>
                              <div className="text-xs opacity-75 mt-1">
                                {apt.startHour}:00 - {apt.endHour}:00
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Divider */}
                    {showTeachers && showStudents && (
                      <div className="w-px bg-gray-200" />
                    )}

                    {/* Right side - Students */}
                    {showStudents && (
                      <div className="flex-1">
                        <div className="text-xs font-medium text-gray-500 mb-2">Bénéficiaires</div>
                        <div className="space-y-2">
                          {hourAppointments.map((apt) => (
                            <button
                              key={`s-${apt.id}`}
                              onClick={() => onAppointmentClick?.(apt)}
                              className={`w-full ${apt.studentColor} text-white p-3 rounded-lg hover:opacity-80 transition-opacity text-left shadow-sm`}
                            >
                              <div className="font-semibold">{apt.studentName}</div>
                              <div className="text-sm opacity-90 mt-1">avec {apt.teacherName}</div>
                              <div className="text-xs opacity-75 mt-1">
                                {apt.startHour}:00 - {apt.endHour}:00
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
