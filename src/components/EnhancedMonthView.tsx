import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface EnhancedMonthViewProps {
  appointments: any[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  showTeachers: boolean;
  showStudents: boolean;
  besoinsTypes: any[];
  onDayClick: (date: Date) => void;
}

export function EnhancedMonthView({
  appointments,
  currentDate,
  onDateChange,
  showTeachers,
  showStudents,
  besoinsTypes,
  onDayClick,
}: EnhancedMonthViewProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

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
    const date = new Date(year, month, day);
    return appointments.filter(
      (apt) => apt.date.toDateString() === date.toDateString()
    );
  };

  const prevMonth = () => {
    onDateChange(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    onDateChange(new Date(year, month + 1, 1));
  };

  const monthName = firstDay.toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
  });
  const weekDays = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  const today = new Date();

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold capitalize text-gray-800">
            {monthName}
          </h2>
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={prevMonth}
              className="p-1.5 hover:bg-white rounded-md transition-all shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => onDateChange(new Date())}
              className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-md font-medium"
            >
              Ce mois
            </button>
            <button
              onClick={nextMonth}
              className="p-1.5 hover:bg-white rounded-md transition-all shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Week day headers */}
      <div className="grid grid-cols-7 border-b bg-gray-50">
        {weekDays.map((day) => (
          <div
            key={day}
            className="p-3 text-center text-sm font-medium text-gray-600"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="flex-1 grid grid-cols-7 auto-rows-fr overflow-auto">
        {days.map((day, index) => {
          const dayAppointments = day ? getAppointmentsForDay(day) : [];
          const isToday =
            day &&
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

          const date = day ? new Date(year, month, day) : null;

          return (
            <button
              key={index}
              onClick={() => date && onDayClick(date)}
              disabled={!day}
              className={`border-r border-b p-2 overflow-hidden text-left transition-colors ${
                day
                  ? 'bg-white hover:bg-blue-50 cursor-pointer'
                  : 'bg-gray-50 cursor-default'
              } ${isToday ? 'bg-green-50 hover:bg-green-100' : ''}`}
            >
              {day && (
                <>
                  <div
                    className={`text-sm font-medium mb-1 ${
                      isToday ? 'text-green-600 font-bold' : 'text-gray-700'
                    }`}
                  >
                    {day}
                  </div>

                  <div className="space-y-1">
                    {dayAppointments.slice(0, 3).map((apt) => {
                      const besoinInfo = besoinsTypes.find(
                        (b) => b.id === apt.besoinType
                      );
                      return (
                        <div
                          key={apt.id}
                          className={`text-xs px-1.5 py-0.5 rounded text-white truncate ${
                            besoinInfo?.color || 'bg-gray-500'
                          }`}
                        >
                          {apt.startHour}h {besoinInfo?.icon}
                        </div>
                      );
                    })}
                    {dayAppointments.length > 3 && (
                      <div className="text-xs text-gray-500 px-1">
                        +{dayAppointments.length - 3} autre(s)
                      </div>
                    )}
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
