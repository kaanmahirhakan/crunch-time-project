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

interface MonthViewProps {
  appointments: Appointment[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  showTeachers: boolean;
  showStudents: boolean;
}

export function MonthView({ 
  appointments, 
  currentDate, 
  onDateChange,
  showTeachers,
  showStudents 
}: MonthViewProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  // Generate calendar days
  const days = [];
  const totalCells = Math.ceil((daysInMonth + startingDayOfWeek) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    const dayNumber = i - startingDayOfWeek + 1;
    if (dayNumber > 0 && dayNumber <= daysInMonth) {
      days.push(dayNumber);
    } else {
      days.push(null);
    }
  }

  const getAppointmentsForDay = (day: number) => {
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate.getDate() === day &&
             aptDate.getMonth() === month &&
             aptDate.getFullYear() === year;
    });
  };

  const handlePrevMonth = () => {
    onDateChange(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    onDateChange(new Date(year, month + 1, 1));
  };

  const monthName = firstDay.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  const weekDays = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold capitalize">{monthName}</h2>
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Week day headers */}
      <div className="grid grid-cols-7 border-b bg-gray-50">
        {weekDays.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="flex-1 grid grid-cols-7 auto-rows-fr">
        {days.map((day, index) => {
          const dayAppointments = day ? getAppointmentsForDay(day) : [];
          const isToday = day && 
            day === new Date().getDate() && 
            month === new Date().getMonth() && 
            year === new Date().getFullYear();

          return (
            <div
              key={index}
              className={`border-r border-b p-2 overflow-hidden ${
                day ? 'bg-white hover:bg-gray-50' : 'bg-gray-50'
              } ${isToday ? 'bg-blue-50' : ''}`}
            >
              {day && (
                <>
                  <div className={`text-sm font-medium mb-1 ${
                    isToday ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {day}
                  </div>
                  
                  <div className="space-y-1">
                    {/* Teacher appointments (left side) */}
                    {showTeachers && dayAppointments.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {dayAppointments.map((apt) => (
                          <div
                            key={`t-${apt.id}`}
                            className={`w-2 h-2 rounded-full ${apt.teacherColor}`}
                            title={`${apt.teacherName} - ${apt.startHour}:00`}
                          />
                        ))}
                      </div>
                    )}
                    
                    {/* Student appointments (right side) */}
                    {showStudents && dayAppointments.length > 0 && (
                      <div className="flex flex-wrap gap-1 justify-end">
                        {dayAppointments.map((apt) => (
                          <div
                            key={`s-${apt.id}`}
                            className={`w-2 h-2 rounded-full ${apt.studentColor}`}
                            title={`${apt.studentName} - ${apt.startHour}:00`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {dayAppointments.length > 0 && (
                    <div className="text-xs text-gray-500 mt-1">
                      {dayAppointments.length} RDV
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
