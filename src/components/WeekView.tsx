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

interface WeekViewProps {
  appointments: Appointment[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  showTeachers: boolean;
  showStudents: boolean;
  onAppointmentClick?: (appointment: Appointment) => void;
}

export function WeekView({ 
  appointments, 
  currentDate, 
  onDateChange,
  showTeachers,
  showStudents,
  onAppointmentClick 
}: WeekViewProps) {
  const hours = Array.from({ length: 14 }, (_, i) => i + 8); // 8:00 to 21:00

  // Get the week starting from Sunday
  const getWeekDays = () => {
    const start = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay());
    
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      return day;
    });
  };

  const weekDays = getWeekDays();

  const getAppointmentsForDayAndHour = (date: Date, hour: number) => {
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate.toDateString() === date.toDateString() &&
             apt.startHour === hour;
    });
  };

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    onDateChange(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    onDateChange(newDate);
  };

  const formatWeekRange = () => {
    const start = weekDays[0];
    const end = weekDays[6];
    return `${start.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} - ${end.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={handlePrevWeek}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold">{formatWeekRange()}</h2>
        <button
          onClick={handleNextWeek}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Calendar grid */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-max">
          {/* Day headers */}
          <div className="grid grid-cols-8 border-b sticky top-0 bg-white z-10">
            <div className="p-3 border-r bg-gray-50 font-medium text-sm">Heure</div>
            {weekDays.map((day, index) => {
              const isToday = day.toDateString() === new Date().toDateString();
              return (
                <div
                  key={index}
                  className={`p-3 border-r text-center ${
                    isToday ? 'bg-blue-50' : 'bg-gray-50'
                  }`}
                >
                  <div className={`text-sm font-medium ${
                    isToday ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {day.toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </div>
                  <div className={`text-xs ${
                    isToday ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {day.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time slots */}
          {hours.map((hour) => (
            <div key={hour} className="grid grid-cols-8 border-b" style={{ minHeight: '80px' }}>
              <div className="p-3 border-r bg-gray-50 text-sm font-medium text-gray-600">
                {hour}:00
              </div>
              {weekDays.map((day, dayIndex) => {
                const dayAppointments = getAppointmentsForDayAndHour(day, hour);
                return (
                  <div key={dayIndex} className="border-r p-1 relative">
                    <div className="flex gap-1 h-full">
                      {/* Left side - Teachers */}
                      {showTeachers && (
                        <div className="flex-1 space-y-1">
                          {dayAppointments.map((apt) => (
                            <button
                              key={`t-${apt.id}`}
                              onClick={() => onAppointmentClick?.(apt)}
                              className={`w-full ${apt.teacherColor} text-white text-xs p-1 rounded hover:opacity-80 transition-opacity text-left`}
                              style={{ height: `${(apt.endHour - apt.startHour) * 80}px` }}
                            >
                              <div className="font-medium truncate">{apt.teacherName}</div>
                              <div className="truncate opacity-90">{apt.studentName}</div>
                              <div className="text-xs opacity-75">
                                {apt.startHour}:00-{apt.endHour}:00
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {/* Right side - Students */}
                      {showStudents && (
                        <div className="flex-1 space-y-1">
                          {dayAppointments.map((apt) => (
                            <button
                              key={`s-${apt.id}`}
                              onClick={() => onAppointmentClick?.(apt)}
                              className={`w-full ${apt.studentColor} text-white text-xs p-1 rounded hover:opacity-80 transition-opacity text-left`}
                              style={{ height: `${(apt.endHour - apt.startHour) * 80}px` }}
                            >
                              <div className="font-medium truncate">{apt.studentName}</div>
                              <div className="truncate opacity-90">{apt.teacherName}</div>
                              <div className="text-xs opacity-75">
                                {apt.startHour}:00-{apt.endHour}:00
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
