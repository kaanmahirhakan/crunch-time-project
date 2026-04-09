import React, { useState, useRef } from 'react';
import { ViewToggle } from './components/ViewToggle';
import { ControlBar } from './components/ControlBar';
import { PersonList } from './components/PersonList';
import { ChatBot } from './components/ChatBot';
import { AddAppointmentModalSmart } from './components/AddAppointmentModalSmart';
import { DayAppointmentsModal } from './components/DayAppointmentsModal';
import { PersonalPlanning } from './components/PersonalPlanning';
import { ChatWindow } from './components/ChatWindow';
import { EnhancedMonthView } from './components/EnhancedMonthView';
import { 
  Plus, X, ArrowLeft, Calendar, MessageCircle, Trash2, AlertCircle, 
  ChevronLeft, ChevronRight, Clock, User, FileText, Copy, CheckCircle2,
  Repeat, CalendarDays, Settings2, Paperclip, Image, File, XCircle,
  Phone, Mail, Briefcase, Heart, UserCircle, MapPin, Shield, Award, GraduationCap
} from 'lucide-react';
import { toast, Toaster } from 'sonner@2.0.3';
import { intervenants, beneficiaires } from './data/profiles';

// Types de besoins pour personnes en situation de handicap moteur
export const BESOINS_HANDICAP_MOTEUR = [
  { id: 'kinesitherapie', label: 'Kinésithérapie', icon: '💪', color: 'bg-amber-500' },
  { id: 'ergotherapie', label: 'Ergothérapie', icon: '🤲', color: 'bg-teal-500' },
  { id: 'psychomotricite', label: 'Psychomotricité', icon: '🧠', color: 'bg-purple-500' },
  { id: 'orthophonie', label: 'Orthophonie', icon: '🗣️', color: 'bg-rose-500' },
  { id: 'reeducation', label: 'Rééducation locomotrice', icon: '🚶', color: 'bg-blue-500' },
  { id: 'balneotherapie', label: 'Balnéothérapie', icon: '🏊', color: 'bg-cyan-500' },
  { id: 'equitation_adaptee', label: 'Équitation adaptée', icon: '🐴', color: 'bg-emerald-500' },
  { id: 'massage_therapeutique', label: 'Massage thérapeutique', icon: '💆', color: 'bg-pink-500' },
  { id: 'conseil_technique', label: 'Conseil technique orthopédique', icon: '🦿', color: 'bg-indigo-500' },
  { id: 'adaptation_logement', label: 'Adaptation du logement', icon: '🏠', color: 'bg-orange-500' },
  { id: 'aide_menagere', label: 'Aide ménagère adaptée', icon: '🧹', color: 'bg-lime-500' },
  { id: 'transport_adapte', label: 'Transport adapté', icon: '🚐', color: 'bg-sky-500' },
  { id: 'activite_physique_adaptee', label: 'Activité physique adaptée', icon: '🏋️', color: 'bg-red-500' },
  { id: 'accompagnement_scolaire', label: 'Accompagnement scolaire', icon: '📚', color: 'bg-yellow-500' },
  { id: 'soutien_psychologique', label: 'Soutien psychologique', icon: '💚', color: 'bg-green-500' },
  { id: 'integration_socioprofessionnelle', label: 'Intégration socioprofessionnelle', icon: '💼', color: 'bg-violet-500' },
] as const;

// Sample appointments
const initialAppointments = [
  {
    id: 1,
    teacherId: 1,
    studentId: 1,
    teacherName: 'Ahmed Benali',
    studentName: 'Ali Hassan',
    date: new Date(2026, 2, 24),
    startHour: 10,
    endHour: 11,
    besoinType: 'kinesitherapie',
    besoinLabel: 'Kinésithérapie',
    notes: 'Renforcement musculaire membre inférieur droit post-opératoire',
    teacherColor: 'bg-amber-500',
    studentColor: 'bg-blue-500'
  },
  {
    id: 2,
    teacherId: 2,
    studentId: 2,
    teacherName: 'Sarah Dubois',
    studentName: 'Amira Khalil',
    date: new Date(2026, 2, 24),
    startHour: 14,
    endHour: 15,
    besoinType: 'ergotherapie',
    besoinLabel: 'Ergothérapie',
    notes: 'Réapprentissage des activités de la vie quotidienne, préhension',
    teacherColor: 'bg-teal-500',
    studentColor: 'bg-rose-500'
  },
  {
    id: 3,
    teacherId: 3,
    studentId: 3,
    teacherName: 'Hassan Alami',
    studentName: 'Mohamed Ali',
    date: new Date(2026, 2, 25),
    startHour: 9,
    endHour: 10,
    besoinType: 'equitation_adaptee',
    besoinLabel: 'Équitation adaptée',
    notes: 'Séance en extérieur, travail équilibre et coordination',
    teacherColor: 'bg-emerald-500',
    studentColor: 'bg-purple-500'
  },
  {
    id: 4,
    teacherId: 1,
    studentId: 4,
    teacherName: 'Ahmed Benali',
    studentName: 'Layla Ahmed',
    date: new Date(2026, 2, 26),
    startHour: 11,
    endHour: 12,
    besoinType: 'reeducation',
    besoinLabel: 'Rééducation locomotrice',
    notes: 'Marche avec décharge partielle, appareillage',
    teacherColor: 'bg-blue-500',
    studentColor: 'bg-cyan-500'
  },
  {
    id: 5,
    teacherId: 4,
    studentId: 5,
    teacherName: 'Fatima Mansouri',
    studentName: 'Yusuf Hassan',
    date: new Date(2026, 2, 27),
    startHour: 16,
    endHour: 17,
    besoinType: 'psychomotricite',
    besoinLabel: 'Psychomotricité',
    notes: 'Schéma corporel, latéralité, représentation spatiale',
    teacherColor: 'bg-purple-500',
    studentColor: 'bg-emerald-500'
  },
  {
    id: 6,
    teacherId: 2,
    studentId: 1,
    teacherName: 'Sarah Dubois',
    studentName: 'Ali Hassan',
    date: new Date(2026, 2, 19),
    startHour: 10,
    endHour: 11,
    besoinType: 'balneotherapie',
    besoinLabel: 'Balnéothérapie',
    notes: 'Séance en piscine, mobilité articulaire douce',
    teacherColor: 'bg-cyan-500',
    studentColor: 'bg-blue-500'
  },
  {
    id: 7,
    teacherId: 3,
    studentId: 2,
    teacherName: 'Hassan Alami',
    studentName: 'Amira Khalil',
    date: new Date(2026, 2, 19),
    startHour: 14,
    endHour: 15,
    besoinType: 'accompagnement_scolaire',
    besoinLabel: 'Accompagnement scolaire',
    notes: 'Adaptation du poste de travail, ergonomie',
    teacherColor: 'bg-yellow-500',
    studentColor: 'bg-rose-500'
  },
];

// Transform data
const teachers = intervenants.map(i => ({
  id: i.id,
  name: `${i.firstName} ${i.lastName}`,
  status: i.status,
  color: i.color,
  specialites: i.specialites || [],
  email: i.email,
  phone: i.phone
}));

const students = beneficiaires.map(b => ({
  id: b.id,
  name: `${b.firstName} ${b.lastName}`,
  status: b.status,
  color: b.color,
  besoins: b.besoins || [],
  pathologie: b.pathologie,
  email: b.email,
  phone: b.phone,
  tuteur: b.tuteur
}));

// Types pour les RDV fixes
interface RecurringAppointment {
  id: number;
  studentId: number;
  studentName: string;
  teacherId: number;
  teacherName: string;
  dayOfWeek: number;
  startHour: number;
  endHour: number;
  besoinType: string;
  besoinLabel: string;
  notes: string;
  teacherColor: string;
  studentColor: string;
  isActive: boolean;
}

// Sample recurring appointments
const initialRecurringAppointments: RecurringAppointment[] = [
  {
    id: 1,
    studentId: 1,
    studentName: 'Ali Hassan',
    teacherId: 1,
    teacherName: 'Ahmed Benali',
    dayOfWeek: 1,
    startHour: 10,
    endHour: 11,
    besoinType: 'kinesitherapie',
    besoinLabel: 'Kinésithérapie',
    notes: 'Séance hebdomadaire de renforcement',
    teacherColor: 'bg-amber-500',
    studentColor: 'bg-blue-500',
    isActive: true
  },
  {
    id: 2,
    studentId: 1,
    studentName: 'Ali Hassan',
    teacherId: 2,
    teacherName: 'Sarah Dubois',
    dayOfWeek: 3,
    startHour: 14,
    endHour: 15,
    besoinType: 'balneotherapie',
    besoinLabel: 'Balnéothérapie',
    notes: 'Séance en piscine',
    teacherColor: 'bg-cyan-500',
    studentColor: 'bg-blue-500',
    isActive: true
  },
  {
    id: 3,
    studentId: 2,
    studentName: 'Amira Khalil',
    teacherId: 2,
    teacherName: 'Sarah Dubois',
    dayOfWeek: 2,
    startHour: 9,
    endHour: 10,
    besoinType: 'ergotherapie',
    besoinLabel: 'Ergothérapie',
    notes: 'Travail de la préhension',
    teacherColor: 'bg-teal-500',
    studentColor: 'bg-rose-500',
    isActive: true
  }
];

// Type pour les pièces jointes
interface Attachment {
  id: string;
  name: string;
  type: 'image' | 'file';
  url: string;
  size: number;
}

// Modal de détail d'un rendez-vous (pour vue jour et semaine)
interface AppointmentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any | null;
  teachers: any[];
  students: any[];
  onDeleteAppointment: (id: number) => void;
  onScheduleClick: (personId: number, type: 'teacher' | 'student') => void;
  onChatClick: (personId: number, type: 'teacher' | 'student') => void;
  onPrevious?: () => void;
  onNext?: () => void;
}

const AppointmentDetailModal: React.FC<AppointmentDetailModalProps> = ({
  isOpen,
  onClose,
  appointment,
  teachers,
  students,
  onDeleteAppointment,
  onScheduleClick,
  onChatClick,
  onPrevious,
  onNext
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!isOpen || !appointment) return null;

  const besoinInfo = BESOINS_HANDICAP_MOTEUR.find(b => b.id === appointment.besoinType);
  const teacher = teachers.find(t => t.id === appointment.teacherId);
  const student = students.find(s => s.id === appointment.studentId);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleDelete = () => {
    onDeleteAppointment(appointment.id);
    setConfirmDelete(false);
    onClose();
  };

  const isToday = new Date(appointment.date).toDateString() === new Date().toDateString();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className={`px-6 py-4 flex items-center justify-between ${
          isToday ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-indigo-500 to-purple-600'
        } text-white`}>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-lg font-semibold capitalize">Détail du rendez-vous</h2>
              <p className="text-sm text-white/90">{formatDate(appointment.date)}</p>
            </div>
          </div>
          
          {/* Navigation entre RDV */}
          {(onPrevious || onNext) && (
            <div className="flex items-center gap-2">
              {onPrevious && (
                <button onClick={onPrevious} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {onNext && (
                <button onClick={onNext} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Plage horaire et type */}
          <div className="flex items-center gap-4">
            <div className="px-5 py-3 bg-gray-100 rounded-xl font-mono text-2xl font-bold text-gray-800 flex items-center gap-3">
              <Clock className="w-6 h-6 text-gray-500" />
              {appointment.startHour.toString().padStart(2, '0')}:00 - {appointment.endHour.toString().padStart(2, '0')}:00
            </div>
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl text-white font-medium ${besoinInfo?.color || 'bg-gray-500'}`}>
              <span className="text-xl">{besoinInfo?.icon}</span>
              <span>{appointment.besoinLabel || besoinInfo?.label}</span>
            </div>
          </div>

          {/* Participants */}
          <div className="grid grid-cols-2 gap-4">
            {/* Intervenant */}
            <div className="p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 transition-colors">
              <p className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                <User className="w-4 h-4" /> Intervenant
              </p>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-14 h-14 rounded-full ${appointment.teacherColor} flex items-center justify-center text-white text-xl font-bold`}>
                  {appointment.teacherName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-lg">{appointment.teacherName}</p>
                  <p className="text-sm text-gray-500">{teacher?.specialites?.join(', ') || 'Non spécifié'}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onScheduleClick(appointment.teacherId, 'teacher')}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
                >
                  <Calendar className="w-4 h-4" /> Planning
                </button>
                <button
                  onClick={() => onChatClick(appointment.teacherId, 'teacher')}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" /> Discuter
                </button>
              </div>
            </div>

            {/* Bénéficiaire */}
            <div className="p-4 rounded-xl border-2 border-gray-100 hover:border-pink-200 transition-colors">
              <p className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                <User className="w-4 h-4" /> Bénéficiaire
              </p>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-14 h-14 rounded-full ${appointment.studentColor} flex items-center justify-center text-white text-xl font-bold`}>
                  {appointment.studentName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-lg">{appointment.studentName}</p>
                  <p className="text-sm text-gray-500">{student?.pathologie || 'Non spécifié'}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onScheduleClick(appointment.studentId, 'student')}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
                >
                  <Calendar className="w-4 h-4" /> Planning
                </button>
                <button
                  onClick={() => onChatClick(appointment.studentId, 'student')}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" /> Discuter
                </button>
              </div>
            </div>
          </div>

          {/* Notes */}
          {appointment.notes && (
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-sm font-medium text-amber-900 mb-2 flex items-center gap-2">
                <FileText className="w-5 h-5" /> Description / Notes
              </p>
              <p className="text-amber-800 leading-relaxed">{appointment.notes}</p>
            </div>
          )}
        </div>

        {/* Footer avec suppression */}
        <div className="px-6 py-4 bg-gray-50 border-t flex items-center justify-between">
          {confirmDelete ? (
            <div className="flex items-center gap-3 animate-in fade-in">
              <span className="text-sm text-red-600 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-4 h-4" />
                Confirmer la suppression ?
              </span>
              <button
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-1.5 text-sm text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
            >
              <Trash2 className="w-5 h-5" />
              Supprimer ce rendez-vous
            </button>
          )}
          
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
};

// Vue Jour améliorée
interface EnhancedDayViewProps {
  appointments: any[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  showTeachers: boolean;
  showStudents: boolean;
  besoinsTypes: typeof BESOINS_HANDICAP_MOTEUR;
  onOpenDetail: (appointment: any, allDayAppointments: any[], currentIndex: number) => void;
}

const EnhancedDayView: React.FC<EnhancedDayViewProps> = ({
  appointments,
  currentDate,
  onDateChange,
  showTeachers,
  showStudents,
  besoinsTypes,
  onOpenDetail
}) => {
  const hours = Array.from({ length: 12 }, (_, i) => i + 8);
  
  const dayAppointments = appointments.filter(
    apt => apt.date.toDateString() === currentDate.toDateString()
  ).sort((a, b) => a.startHour - b.startHour);

  const isToday = currentDate.toDateString() === new Date().toDateString();

  const prevDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const nextDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-4">
          <h2 className={`text-xl font-semibold capitalize ${isToday ? 'text-green-600' : 'text-gray-800'}`}>
            {currentDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
            {isToday && <span className="ml-2 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">Aujourd'hui</span>}
          </h2>
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button onClick={prevDay} className="p-1.5 hover:bg-white rounded-md transition-all shadow-sm">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onDateChange(new Date())}
              className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-md font-medium"
            >
              Aujourd'hui
            </button>
            <button onClick={nextDay} className="p-1.5 hover:bg-white rounded-md transition-all shadow-sm">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-500">{dayAppointments.length} rendez-vous</p>
      </div>

      {/* Day grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="relative min-h-full">
          {hours.map(hour => {
            const hourAppointments = dayAppointments.filter(
              apt => apt.startHour <= hour && apt.endHour > hour
            );

            return (
              <div key={hour} className="flex border-b min-h-[100px]">
                <div className="w-20 py-3 px-4 text-sm font-medium text-gray-500 border-r bg-gray-50 text-right">
                  {hour}:00
                </div>
                <div className="flex-1 p-2 space-y-2">
                  {hourAppointments
                    .filter(apt => apt.startHour === hour)
                    .map((apt) => {
                      const besoinInfo = besoinsTypes.find(b => b.id === apt.besoinType);
                      const aptIndex = dayAppointments.findIndex(a => a.id === apt.id);
                      
                      return (
                        <button
                          key={apt.id}
                          onClick={() => onOpenDetail(apt, dayAppointments, aptIndex)}
                          className="w-full text-left p-4 rounded-lg border-2 hover:shadow-md transition-all group relative overflow-hidden bg-white hover:border-blue-200"
                        >
                          <div className={`absolute left-0 top-0 bottom-0 w-2 ${besoinInfo?.color || 'bg-gray-500'}`} />
                          <div className="pl-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-mono font-bold text-xl text-gray-800">
                                {apt.startHour}:00 - {apt.endHour}:00
                              </span>
                              <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${besoinInfo?.color || 'bg-gray-500'}`}>
                                {besoinInfo?.icon} {apt.besoinLabel}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              {showTeachers && (
                                <span className="flex items-center gap-2 font-medium">
                                  <span className={`w-3 h-3 rounded-full ${apt.teacherColor}`} />
                                  {apt.teacherName}
                                </span>
                              )}
                              {showTeachers && showStudents && <span className="text-gray-400">→</span>}
                              {showStudents && (
                                <span className="flex items-center gap-2 font-medium">
                                  <span className={`w-3 h-3 rounded-full ${apt.studentColor}`} />
                                  {apt.studentName}
                                </span>
                              )}
                            </div>
                            {apt.notes && (
                              <p className="mt-2 text-sm text-gray-500 line-clamp-2 bg-gray-50 p-2 rounded">{apt.notes}</p>
                            )}
                          </div>
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="p-2 bg-blue-500 text-white rounded-lg shadow-md">
                              <ChevronRight className="w-5 h-5" />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Vue Semaine améliorée
interface EnhancedWeekViewProps {
  appointments: any[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  showTeachers: boolean;
  showStudents: boolean;
  besoinsTypes: typeof BESOINS_HANDICAP_MOTEUR;
  onOpenDetail: (appointment: any, allWeekAppointments: any[], currentIndex: number) => void;
}

const EnhancedWeekView: React.FC<EnhancedWeekViewProps> = ({
  appointments,
  currentDate,
  onDateChange,
  showTeachers,
  showStudents,
  besoinsTypes,
  onOpenDetail
}) => {
  const getWeekStart = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };

  const weekStart = getWeekStart(currentDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  const hours = Array.from({ length: 12 }, (_, i) => i + 8);

  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    onDateChange(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    onDateChange(newDate);
  };

  const getAppointmentsForDayAndHour = (day: Date, hour: number) => {
    return appointments.filter(apt => {
      const sameDay = apt.date.toDateString() === day.toDateString();
      const inHour = apt.startHour <= hour && apt.endHour > hour;
      return sameDay && inHour;
    }).sort((a, b) => a.startHour - b.startHour);
  };

  const today = new Date();

  // Collecter tous les RDV de la semaine pour la navigation
  const allWeekAppointments = weekDays.flatMap(day => 
    appointments.filter(apt => apt.date.toDateString() === day.toDateString())
  ).sort((a, b) => {
    const dayDiff = a.date.getTime() - b.date.getTime();
    if (dayDiff !== 0) return dayDiff;
    return a.startHour - b.startHour;
  });

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Semaine du {weekStart.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
          </h2>
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button onClick={prevWeek} className="p-1.5 hover:bg-white rounded-md transition-all shadow-sm">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onDateChange(new Date())}
              className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-md font-medium"
            >
              Cette semaine
            </button>
            <button onClick={nextWeek} className="p-1.5 hover:bg-white rounded-md transition-all shadow-sm">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-500">{allWeekAppointments.length} rendez-vous cette semaine</p>
      </div>

      {/* Week grid */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-[1000px]">
          {/* Days header */}
          <div className="grid grid-cols-8 sticky top-0 z-10 bg-white border-b">
            <div className="p-3 bg-gray-50 border-r" />
            {weekDays.map((day, idx) => {
              const isToday = day.toDateString() === today.toDateString();
              const dayAppointments = appointments.filter(apt => apt.date.toDateString() === day.toDateString());
              
              return (
                <div 
                  key={idx} 
                  className={`p-3 text-center border-r ${isToday ? 'bg-green-50' : ''}`}
                >
                  <p className={`text-sm font-medium ${isToday ? 'text-green-700' : 'text-gray-600'}`}>
                    {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'][idx]}
                  </p>
                  <p className={`text-lg font-bold ${isToday ? 'text-green-600' : 'text-gray-800'}`}>
                    {day.getDate()}
                  </p>
                  {dayAppointments.length > 0 && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                      {dayAppointments.length}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time slots */}
          {hours.map(hour => (
            <div key={hour} className="grid grid-cols-8 border-b min-h-[120px]">
              <div className="p-2 text-sm font-medium text-gray-500 border-r bg-gray-50 text-right">
                {hour}:00
              </div>
              {weekDays.map((day, dayIdx) => {
                const hourAppointments = getAppointmentsForDayAndHour(day, hour);
                const startingAppointments = hourAppointments.filter(apt => apt.startHour === hour);

                return (
                  <div key={dayIdx} className={`p-1.5 border-r space-y-1.5 ${day.toDateString() === today.toDateString() ? 'bg-green-50/30' : ''}`}>
                    {startingAppointments.map(apt => {
                      const besoinInfo = besoinsTypes.find(b => b.id === apt.besoinType);
                      const aptIndex = allWeekAppointments.findIndex(a => a.id === apt.id);
                      
                      return (
                        <button
                          key={apt.id}
                          onClick={() => onOpenDetail(apt, allWeekAppointments, aptIndex)}
                          className="w-full p-3 rounded-lg text-left hover:shadow-md transition-all group relative overflow-hidden bg-white border border-gray-200 hover:border-blue-300"
                        >
                          <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${besoinInfo?.color || 'bg-gray-500'}`} />
                          <div className="pl-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-sm">{apt.startHour}:00-{apt.endHour}:00</span>
                              <span className="text-lg">{besoinInfo?.icon}</span>
                            </div>
                            <div className="space-y-0.5 text-xs">
                              {showTeachers && (
                                <div className="flex items-center gap-1.5">
                                  <span className={`w-2 h-2 rounded-full ${apt.teacherColor}`} />
                                  <span className="truncate font-medium">{apt.teacherName}</span>
                                </div>
                              )}
                              {showStudents && (
                                <div className="flex items-center gap-1.5">
                                  <span className={`w-2 h-2 rounded-full ${apt.studentColor}`} />
                                  <span className="truncate text-gray-600">{apt.studentName}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Modal de gestion des RDV fixes
interface RecurringAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: any;
  teachers: any[];
  recurringAppointments: RecurringAppointment[];
  onSaveRecurring: (newAppointments: RecurringAppointment[]) => void;
  onDuplicateToWeek: (weekStart: Date) => void;
}

const RecurringAppointmentsModal: React.FC<RecurringAppointmentsModalProps> = ({
  isOpen,
  onClose,
  student,
  teachers,
  recurringAppointments,
  onSaveRecurring,
  onDuplicateToWeek
}) => {
  const [newAppointments, setNewAppointments] = useState<RecurringAppointment[]>([]);
  const [weekStart, setWeekStart] = useState(new Date());

  if (!isOpen || !student) return null;

  const handleAddRecurring = () => {
    const newRecurrence: RecurringAppointment = {
      id: Date.now(),
      studentId: student.id,
      studentName: student.name,
      teacherId: 0,
      teacherName: '',
      dayOfWeek: 1,
      startHour: 8,
      endHour: 9,
      besoinType: 'kinesitherapie',
      besoinLabel: 'Kinésithérapie',
      notes: '',
      teacherColor: 'bg-amber-500',
      studentColor: 'bg-blue-500',
      isActive: true
    };
    setNewAppointments([...newAppointments, newRecurrence]);
  };

  const handleDeleteRecurring = (id: number) => {
    setNewAppointments(prev => prev.filter(ra => ra.id !== id));
  };

  const handleSave = () => {
    onSaveRecurring(newAppointments);
    onClose();
  };

  const handleDuplicate = () => {
    onDuplicateToWeek(weekStart);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-lg font-semibold capitalize">Gestion des RDV fixes de {student.name}</h2>
              <p className="text-sm text-white/90">Ajoutez, modifiez ou supprimez des rendez-vous récurrents</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Ajouter un nouveau RDV fixe */}
          <button
            onClick={handleAddRecurring}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Ajouter un RDV fixe
          </button>

          {/* Liste des RDV fixes */}
          <div className="space-y-4">
            {newAppointments.map((ra, idx) => (
              <div key={ra.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Jour de la semaine:</span>
                    <select
                      value={ra.dayOfWeek}
                      onChange={(e) => {
                        const newAppointmentsCopy = [...newAppointments];
                        newAppointmentsCopy[idx].dayOfWeek = parseInt(e.target.value);
                        setNewAppointments(newAppointmentsCopy);
                      }}
                      className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg"
                    >
                      <option value={1}>Lundi</option>
                      <option value={2}>Mardi</option>
                      <option value={3}>Mercredi</option>
                      <option value={4}>Jeudi</option>
                      <option value={5}>Vendredi</option>
                      <option value={6}>Samedi</option>
                      <option value={7}>Dimanche</option>
                    </select>
                  </div>
                  <button
                    onClick={() => handleDeleteRecurring(ra.id)}
                    className="p-2 hover:bg-red-500 hover:text-white rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Heure de début:</span>
                    <input
                      type="number"
                      value={ra.startHour}
                      onChange={(e) => {
                        const newAppointmentsCopy = [...newAppointments];
                        newAppointmentsCopy[idx].startHour = parseInt(e.target.value);
                        setNewAppointments(newAppointmentsCopy);
                      }}
                      className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg w-16"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Heure de fin:</span>
                    <input
                      type="number"
                      value={ra.endHour}
                      onChange={(e) => {
                        const newAppointmentsCopy = [...newAppointments];
                        newAppointmentsCopy[idx].endHour = parseInt(e.target.value);
                        setNewAppointments(newAppointmentsCopy);
                      }}
                      className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg w-16"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Intervenant:</span>
                    <select
                      value={ra.teacherId}
                      onChange={(e) => {
                        const newAppointmentsCopy = [...newAppointments];
                        const teacher = teachers.find(t => t.id === parseInt(e.target.value));
                        newAppointmentsCopy[idx].teacherId = parseInt(e.target.value);
                        newAppointmentsCopy[idx].teacherName = teacher?.name || '';
                        newAppointmentsCopy[idx].teacherColor = teacher?.color || 'bg-amber-500';
                        setNewAppointments(newAppointmentsCopy);
                      }}
                      className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg"
                    >
                      <option value={0}>Sélectionnez un intervenant</option>
                      {teachers.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Type de besoin:</span>
                    <select
                      value={ra.besoinType}
                      onChange={(e) => {
                        const newAppointmentsCopy = [...newAppointments];
                        newAppointmentsCopy[idx].besoinType = e.target.value;
                        newAppointmentsCopy[idx].besoinLabel = BESOINS_HANDICAP_MOTEUR.find(b => b.id === e.target.value)?.label || '';
                        setNewAppointments(newAppointmentsCopy);
                      }}
                      className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg"
                    >
                      <option value="">Sélectionnez un type de besoin</option>
                      {BESOINS_HANDICAP_MOTEUR.map(b => (
                        <option key={b.id} value={b.id}>{b.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-sm font-medium">Notes:</span>
                    <input
                      type="text"
                      value={ra.notes}
                      onChange={(e) => {
                        const newAppointmentsCopy = [...newAppointments];
                        newAppointmentsCopy[idx].notes = e.target.value;
                        setNewAppointments(newAppointmentsCopy);
                      }}
                      className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Duplication sur une semaine */}
          <div className="mt-4">
            <p className="text-sm text-gray-500">Dupliquer les RDV fixes sur une semaine:</p>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={weekStart.toISOString().split('T')[0]}
                onChange={(e) => setWeekStart(new Date(e.target.value))}
                className="px-2 py-1 text-sm bg-white border border-gray-300 rounded-lg"
              />
              <button
                onClick={handleDuplicate}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
              >
                <Repeat className="w-4 h-4" />
                Dupliquer
              </button>
            </div>
          </div>
        </div>

        {/* Footer avec sauvegarde */}
        <div className="px-6 py-4 bg-gray-50 border-t flex items-center justify-between">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            Sauvegarder
          </button>
          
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
};

// Chat amélioré avec pièces jointes
interface EnhancedChatWindowProps {
  person: any;
  type: 'teacher' | 'student';
  onClose: () => void;
  onBackToPlanning?: () => void;
  messages: any[];
  onMessagesChange: (messages: any[]) => void;
}

const EnhancedChatWindow: React.FC<EnhancedChatWindowProps> = ({ 
  person, 
  type, 
  onClose,
  onBackToPlanning,
  messages,
  onMessagesChange
}) => {
  const [inputValue, setInputValue] = useState('');
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([]);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!inputValue.trim() && pendingAttachments.length === 0) return;
    
    const newMessage = {
      id: Date.now(),
      sender: 'me',
      content: inputValue,
      time: new Date(),
      attachments: pendingAttachments
    };
    
    onMessagesChange([...messages, newMessage]);
    setInputValue('');
    setPendingAttachments([]);
    
    // Simulation de réponse automatique
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        sender: 'them',
        content: `Merci pour votre message${pendingAttachments.length > 0 ? ' et vos pièces jointes' : ''}. Je suis ${person.name}, ${type === 'teacher' ? 'intervenant' : 'bénéficiaire'}. Je vous répondrai dès que possible.`,
        time: new Date(),
        attachments: []
      };
      onMessagesChange([...messages, response]);
    }, 1500);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'file') => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newAttachment: Attachment = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: type,
          url: e.target?.result as string,
          size: file.size
        };
        setPendingAttachments(prev => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    });
    
    setShowAttachmentMenu(false);
  };

  const removePendingAttachment = (id: string) => {
    setPendingAttachments(prev => prev.filter(att => att.id !== id));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 h-[80vh] flex flex-col">
        {/* Header */}
        <div className={`px-6 py-3 flex items-center justify-between ${person.color} text-white`}>
          <div className="flex items-center gap-3">
            {onBackToPlanning && (
              <button
                onClick={onBackToPlanning}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Retour au planning"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className={`w-10 h-10 rounded-full bg-white/30 flex items-center justify-center text-lg font-bold`}>
              {person.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-semibold">{person.name}</h2>
              <p className="text-xs opacity-90">
                {type === 'teacher' ? 'Intervenant' : 'Bénéficiaire'} • En ligne
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
              }}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              title="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : msg.isSystem ? 'justify-center' : 'justify-start'}`}
            >
              {msg.isSystem ? (
                <span className="text-xs text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                  {msg.content}
                </span>
              ) : (
                <div className={`max-w-[70%] ${msg.sender === 'me' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white text-gray-800 shadow-sm rounded-bl-none'} px-4 py-2 rounded-2xl`}>
                  {/* Pièces jointes du message */}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className={`space-y-2 mb-2 ${msg.sender === 'me' ? 'border-b border-blue-400 pb-2' : 'border-b border-gray-200 pb-2'}`}>
                      {msg.attachments.map((att: Attachment) => (
                        <div key={att.id} className={`flex items-center gap-2 p-2 rounded-lg ${msg.sender === 'me' ? 'bg-blue-600' : 'bg-gray-100'}`}>
                          {att.type === 'image' ? (
                            <div className="relative">
                              <img src={att.url} alt={att.name} className="w-32 h-32 object-cover rounded-lg" />
                              <div className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                                {att.name}
                              </div>
                            </div>
                          ) : (
                            <>
                              <File className={`w-8 h-8 ${msg.sender === 'me' ? 'text-blue-200' : 'text-gray-500'}`} />
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm font-medium truncate ${msg.sender === 'me' ? 'text-white' : 'text-gray-700'}`}>
                                  {att.name}
                                </p>
                                <p className={`text-xs ${msg.sender === 'me' ? 'text-blue-200' : 'text-gray-500'}`}>
                                  {formatFileSize(att.size)}
                                </p>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <p>{msg.content}</p>
                  <span className={`text-xs mt-1 block ${msg.sender === 'me' ? 'text-blue-100' : 'text-gray-400'}`}>
                    {formatTime(msg.time)}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Zone de saisie avec pièces jointes */}
        <div className="p-4 bg-white border-t">
          {/* Prévisualisation des pièces jointes en attente */}
          {pendingAttachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
              {pendingAttachments.map(att => (
                <div key={att.id} className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border shadow-sm">
                  {att.type === 'image' ? (
                    <Image className="w-4 h-4 text-purple-500" />
                  ) : (
                    <File className="w-4 h-4 text-blue-500" />
                  )}
                  <span className="text-sm text-gray-700 truncate max-w-[120px]">{att.name}</span>
                  <span className="text-xs text-gray-400">{formatFileSize(att.size)}</span>
                  <button
                    onClick={() => removePendingAttachment(att.id)}
                    className="p-1 hover:bg-red-50 text-red-500 rounded transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            {/* Bouton pièce jointe */}
            <div className="relative">
              <button
                onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                title="Ajouter une pièce jointe"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              
              {/* Menu d'attachement */}
              {showAttachmentMenu && (
                <div className="absolute bottom-full left-0 mb-2 bg-white border rounded-lg shadow-lg py-2 w-48 z-10">
                  <button
                    onClick={() => imageInputRef.current?.click()}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Image className="w-4 h-4 text-purple-500" />
                    Image
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                  >
                    <File className="w-4 h-4 text-blue-500" />
                    Fichier
                  </button>
                </div>
              )}
            </div>

            {/* Inputs cachés pour les fichiers */}
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFileSelect(e, 'image')}
            />
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => handleFileSelect(e, 'file')}
            />

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Écrivez votre message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() && pendingAttachments.length === 0}
              className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Liste des personnes améliorée avec horaires dynamiques pour les intervenants
interface EnhancedPersonListProps {
  type: 'teacher' | 'student';
  persons: any[];
  appointments: any[];
  view: 'day' | 'week' | 'month';
  currentDate: Date;
  onScheduleClick: (id: number, type: 'teacher' | 'student') => void;
  onChatClick: (id: number, type: 'teacher' | 'student') => void;
  onRecurringClick?: (studentId: number) => void;
  onPersonClick?: (id: number, type: 'teacher' | 'student') => void;
}

const EnhancedPersonList: React.FC<EnhancedPersonListProps> = ({
  type,
  persons,
  appointments,
  view,
  currentDate,
  onScheduleClick,
  onChatClick,
  onRecurringClick,
  onPersonClick
}) => {
  // Fonction pour calculer les horaires à afficher selon la vue
  const getWorkScheduleDisplay = (personId: number) => {
    // Filtrer les RDV de cette personne
    const personAppointments = appointments.filter(apt => 
      type === 'teacher' ? apt.teacherId === personId : apt.studentId === personId
    );

    switch (view) {
      case 'day': {
        // RDV du jour sélectionné
        const dayAppointments = personAppointments.filter(apt => 
          apt.date.toDateString() === currentDate.toDateString()
        ).sort((a, b) => a.startHour - b.startHour);
        
        if (dayAppointments.length === 0) return { text: 'Aucun RDV aujourd\'hui', color: 'text-gray-400', subtext: '' };
        
        const timeSlots = dayAppointments.map(apt => `${apt.startHour}h-${apt.endHour}h`).join(', ');
        const totalHours = dayAppointments.reduce((sum, apt) => sum + (apt.endHour - apt.startHour), 0);
        return { 
          text: `⏰ ${timeSlots}`, 
          color: 'text-blue-600 bg-blue-50',
          subtext: `${dayAppointments.length} RDV (${totalHours}h)`
        };
      }
      
      case 'week': {
        // Calcul des dates de début et fin de semaine
        const weekStart = new Date(currentDate);
        const day = weekStart.getDay();
        const diff = weekStart.getDate() - day + (day === 0 ? -6 : 1); // Lundi
        weekStart.setDate(diff);
        weekStart.setHours(0, 0, 0, 0);
        
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 7);
        
        const weekAppointments = personAppointments.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= weekStart && aptDate < weekEnd;
        });
        
        const totalHours = weekAppointments.reduce((sum, apt) => sum + (apt.endHour - apt.startHour), 0);
        const weekLabel = weekStart.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
        
        if (weekAppointments.length === 0) return { text: 'Aucun RDV cette semaine', color: 'text-gray-400', subtext: '' };
        
        return { 
          text: `📅 ${weekAppointments.length} RDV`, 
          color: 'text-green-600 bg-green-50',
          subtext: `Total: ${totalHours}h (sem. du ${weekLabel})`
        };
      }
      
      case 'month': {
        const monthAppointments = personAppointments.filter(apt => 
          apt.date.getMonth() === currentDate.getMonth() && 
          apt.date.getFullYear() === currentDate.getFullYear()
        );
        
        const totalHours = monthAppointments.reduce((sum, apt) => sum + (apt.endHour - apt.startHour), 0);
        const monthLabel = currentDate.toLocaleDateString('fr-FR', { month: 'short' });
        
        if (monthAppointments.length === 0) return { text: 'Aucun RDV ce mois', color: 'text-gray-400', subtext: '' };
        
        // Calcul des jours travaillés distincts
        const workedDays = new Set(monthAppointments.map(apt => apt.date.toDateString())).size;
        
        return { 
          text: `📊 ${monthAppointments.length} RDV`, 
          color: 'text-purple-600 bg-purple-50',
          subtext: `${totalHours}h sur ${workedDays} jours (${monthLabel})`
        };
      }
      
      default:
        return { text: '', color: '', subtext: '' };
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-3 bg-gray-50 border-b">
        <h3 className="text-sm font-medium text-gray-700">
          {type === 'teacher' ? 'Intervenants' : 'Bénéficiaires'}
          <span className="text-xs font-normal text-gray-500 ml-1">
            ({view === 'day' ? 'jour' : view === 'week' ? 'semaine' : 'mois'})
          </span>
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul className="divide-y divide-gray-200">
          {persons.map(person => {
            const schedule = type === 'teacher' ? getWorkScheduleDisplay(person.id) : null;
            
            return (
              <li key={person.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => onPersonClick?.(person.id, type)}
                >
                  <div className={`w-12 h-12 rounded-full ${person.color} flex items-center justify-center text-white text-lg font-bold shadow-sm group-hover:scale-105 transition-transform`}>
                    {person.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">{person.name}</p>
                    <p className="text-sm text-gray-500 truncate">
                      {type === 'teacher' ? person.specialites?.join(', ') || 'Non spécifié' : person.pathologie || 'Non spécifié'}
                    </p>
                    
                    {/* Affichage des horaires pour les intervenants */}
                    {type === 'teacher' && schedule && (
                      <div className="mt-2 space-y-1">
                        <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${schedule.color}`}>
                          {schedule.text}
                        </span>
                        {schedule.subtext && (
                          <p className="text-xs text-gray-500 pl-1">{schedule.subtext}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Boutons d'action */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <button
                    onClick={() => onScheduleClick(person.id, type)}
                    className="flex items-center justify-center gap-2 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Calendar className="w-4 h-4" /> Planning
                  </button>
                  <button
                    onClick={() => onChatClick(person.id, type)}
                    className="flex items-center justify-center gap-2 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-sm font-medium"
                  >
                    <MessageCircle className="w-4 h-4" /> Discuter
                  </button>
                </div>
                
                {/* Bouton RDV fixes uniquement pour les bénéficiaires */}
                {type === 'student' && onRecurringClick && (
                  <button
                    onClick={() => onRecurringClick(person.id)}
                    className="w-full mt-2 flex items-center justify-center gap-2 py-2 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Repeat className="w-4 h-4" /> RDV Fixes
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

// Modal de fiche info d'une personne
interface PersonInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  person: any;
  type: 'teacher' | 'student';
}

const PersonInfoModal: React.FC<PersonInfoModalProps> = ({
  isOpen,
  onClose,
  person,
  type
}) => {
  if (!isOpen || !person) return null;

  const isTeacher = type === 'teacher';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header avec photo/avatar */}
        <div className={`px-6 py-6 ${person.color} text-white relative`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center text-3xl font-bold border-4 border-white/50">
              {person.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{person.name}</h2>
              <p className="text-white/90 flex items-center gap-2 mt-1">
                {isTeacher ? (
                  <>
                    <Briefcase className="w-4 h-4" /> Intervenant
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4" /> Bénéficiaire
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-6 space-y-6">
          {/* Informations de contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <UserCircle className="w-4 h-4" /> Informations de contact
            </h3>
            
            {person.email && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{person.email}</p>
                </div>
              </div>
            )}
            
            {person.phone && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm text-gray-500">Téléphone</p>
                  <p className="font-medium text-gray-900">{person.phone}</p>
                </div>
              </div>
            )}
            
            {person.status && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Shield className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-500">Statut</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    person.status === 'actif' || person.status === 'Actif' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {person.status}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Informations spécifiques */}
          {isTeacher ? (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Spécialités
              </h3>
              {person.specialites && person.specialites.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {person.specialites.map((spec: string, idx: number) => (
                    <span key={idx} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                      {spec}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 italic">Aucune spécialité renseignée</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Pathologie
                </h3>
                <p className="p-3 bg-pink-50 text-pink-800 rounded-lg">
                  {person.pathologie || 'Non spécifiée'}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <Heart className="w-4 h-4" /> Besoins identifiés
                </h3>
                {person.besoins && person.besoins.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {person.besoins.map((besoin: string, idx: number) => {
                      const besoinInfo = BESOINS_HANDICAP_MOTEUR.find(b => b.id === besoin);
                      return (
                        <span key={idx} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-white ${besoinInfo?.color || 'bg-gray-500'}`}>
                          {besoinInfo?.icon} {besoinInfo?.label || besoin}
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-400 italic">Aucun besoin renseigné</p>
                )}
              </div>

              {person.tuteur && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Tuteur / Contact d'urgence
                  </h3>
                  <div className="p-3 bg-amber-50 rounded-lg space-y-2">
                    <p className="font-medium text-amber-900">{person.tuteur.nom}</p>
                    {person.tuteur.telephone && (
                      <p className="text-sm text-amber-700 flex items-center gap-2">
                        <Phone className="w-4 h-4" /> {person.tuteur.telephone}
                      </p>
                    )}
                    {person.tuteur.lien && (
                      <p className="text-sm text-amber-600">Lien: {person.tuteur.lien}</p>
                    )}
                  </div>
                </div>
              )}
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
};

export default function App() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showTeachers, setShowTeachers] = useState(true);
  const [showStudents, setShowStudents] = useState(true);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [planningPerson, setPlanningPerson] = useState<{person: any, type: 'teacher' | 'student'} | null>(null);
  const [chatPerson, setChatPerson] = useState<{person: any, type: 'teacher' | 'student'} | null>(null);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  
  // États pour le modal de détail de RDV (jour/semaine)
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [dayAppointmentsList, setDayAppointmentsList] = useState<any[]>([]);
  const [currentAppointmentIndex, setCurrentAppointmentIndex] = useState(0);
  
  // États pour les RDV fixes
  const [recurringAppointments, setRecurringAppointments] = useState<RecurringAppointment[]>(initialRecurringAppointments);
  const [selectedStudentForRecurring, setSelectedStudentForRecurring] = useState<any>(null);

  // État pour la fiche info
  const [selectedPersonInfo, setSelectedPersonInfo] = useState<{person: any, type: 'teacher' | 'student'} | null>(null);

  // États pour la conservation des messages des chats
  const [chatbotMessages, setChatbotMessages] = useState<any[]>([
    {
      id: 1,
      text: "Bonjour ! Je suis votre assistant de planning. Vous pouvez me mentionner des intervenants ou bénéficiaires avec @nom pour obtenir des informations.",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  
  const [personalChatMessages, setPersonalChatMessages] = useState<Record<string, any[]>>({});

  // Handler pour ouvrir la fiche info
  const handlePersonClick = (personId: number, type: 'teacher' | 'student') => {
    const person = type === 'teacher' 
      ? teachers.find(t => t.id === personId)
      : students.find(s => s.id === personId);
    
    if (person) {
      setSelectedPersonInfo({ person, type });
    }
  };

  const handleScheduleClick = (personId: number, type: 'teacher' | 'student') => {
    const person = type === 'teacher' 
      ? teachers.find(t => t.id === personId)
      : students.find(s => s.id === personId);
    
    if (person) {
      setPlanningPerson({ person, type });
      toast.info(`Ouverture du planning de ${person.name}`);
    }
  };

  const handleChatClick = (personId: number, type: 'teacher' | 'student') => {
    const person = type === 'teacher' 
      ? teachers.find(t => t.id === personId)
      : students.find(s => s.id === personId);
    
    if (person) {
      setChatPerson({ person, type });
      toast.info(`Ouverture de la conversation avec ${person.name}`);
    }
  };

  const handleDeleteAppointment = (id: number) => {
    const appointment = appointments.find(a => a.id === id);
    setAppointments(prev => prev.filter(a => a.id !== id));
    if (appointment) {
      toast.success(`Rendez-vous "${appointment.besoinLabel}" supprimé`);
    }
  };

  // Helper pour obtenir/créer les messages d'une conversation
  const getChatMessages = (personId: number, type: 'teacher' | 'student', personName: string) => {
    const chatKey = `${type}_${personId}`;
    if (!personalChatMessages[chatKey]) {
      return [
        {
          id: 1,
          sender: 'system',
          content: `Conversation avec ${personName}`,
          time: new Date(),
          isSystem: true,
          attachments: []
        }
      ];
    }
    return personalChatMessages[chatKey];
  };

  // Fonction pour mettre à jour les messages d'une conversation
  const updateChatMessages = (personId: number, type: 'teacher' | 'student', messages: any[]) => {
    const chatKey = `${type}_${personId}`;
    setPersonalChatMessages(prev => ({
      ...prev,
      [chatKey]: messages
    }));
  };

  // Ouvrir le détail d'un RDV avec navigation
  const openAppointmentDetail = (appointment: any, allAppointments: any[], index: number) => {
    setSelectedAppointment(appointment);
    setDayAppointmentsList(allAppointments);
    setCurrentAppointmentIndex(index);
  };

  const navigateAppointment = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' 
      ? Math.max(0, currentAppointmentIndex - 1)
      : Math.min(dayAppointmentsList.length - 1, currentAppointmentIndex + 1);
    
    setCurrentAppointmentIndex(newIndex);
    setSelectedAppointment(dayAppointmentsList[newIndex]);
  };

  const switchFromChatToPlanning = () => {
    if (chatPerson) {
      const { person, type } = chatPerson;
      setChatPerson(null);
      setTimeout(() => setPlanningPerson({ person, type }), 100);
    }
  };

  const switchFromPlanningToChat = () => {
    if (planningPerson) {
      const { person, type } = planningPerson;
      setPlanningPerson(null);
      setTimeout(() => setChatPerson({ person, type }), 100);
    }
  };

  const handleDayClick = (date: Date) => {
    setSelectedDay(date);
  };

  const handleAddAppointment = (newAppointment: any) => {
    const appointment = {
      ...newAppointment,
      id: appointments.length + 1,
    };
    setAppointments([...appointments, appointment]);
    toast.success('Rendez-vous créé avec succès !');
  };

  // Handler pour ouvrir les RDV fixes d'un bénéficiaire
  const handleRecurringClick = (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      setSelectedStudentForRecurring(student);
      toast.info(`Gestion des RDV fixes de ${student.name}`);
    }
  };

  // Sauvegarder les RDV fixes
  const handleSaveRecurring = (newAppointments: RecurringAppointment[]) => {
    const otherRecurrences = recurringAppointments.filter(ra => ra.studentId !== selectedStudentForRecurring.id);
    setRecurringAppointments([...otherRecurrences,...newAppointments]);
  };

  // Dupliquer les RDV fixes sur une semaine
  const handleDuplicateToWeek = (weekStart: Date) => {
    const studentRecurrences = recurringAppointments.filter(
      ra => ra.studentId === selectedStudentForRecurring.id && ra.isActive
    );
    
    if (studentRecurrences.length === 0) {
      toast.error('Aucun RDV fixe actif à dupliquer');
      return;
    }

    const newAppointments: any[] = [];
    
    for (let weekOffset = 0; weekOffset < 4; weekOffset++) {
      studentRecurrences.forEach(rec => {
        const appointmentDate = new Date(weekStart);
        const dayDiff = rec.dayOfWeek - 1;
        appointmentDate.setDate(appointmentDate.getDate() + (weekOffset * 7) + dayDiff);
        
        newAppointments.push({
          id: Date.now() + Math.random(),
          teacherId: rec.teacherId,
          studentId: rec.studentId,
          teacherName: rec.teacherName,
          studentName: rec.studentName,
          date: appointmentDate,
          startHour: rec.startHour,
          endHour: rec.endHour,
          besoinType: rec.besoinType,
          besoinLabel: rec.besoinLabel,
          notes: `${rec.notes} (Semaine ${weekOffset + 1})`,
          teacherColor: rec.teacherColor,
          studentColor: rec.studentColor
        });
      });
    }

    setAppointments(prev => [...prev, ...newAppointments]);
    toast.success(`${newAppointments.length} rendez-vous créés sur 4 semaines`);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Toaster position="top-right" richColors />
      
      {/* Modals */}
      {planningPerson && (
        <PersonalPlanning
          person={planningPerson.person}
          type={planningPerson.type}
          appointments={appointments}
          onClose={() => setPlanningPerson(null)}
          onChatClick={switchFromPlanningToChat}
        />
      )}

      {/* Chat amélioré avec pièces jointes */}
      {chatPerson && (
        <EnhancedChatWindow
          person={chatPerson.person}
          type={chatPerson.type}
          onClose={() => setChatPerson(null)}
          onBackToPlanning={switchFromChatToPlanning}
          messages={getChatMessages(chatPerson.person.id, chatPerson.type, chatPerson.person.name)}
          onMessagesChange={(messages) => updateChatMessages(chatPerson.person.id, chatPerson.type, messages)}
        />
      )}

      {/* Modal de fiche info */}
      <PersonInfoModal
        isOpen={!!selectedPersonInfo}
        onClose={() => setSelectedPersonInfo(null)}
        person={selectedPersonInfo?.person}
        type={selectedPersonInfo?.type || 'teacher'}
      />

      {/* Modal de détail des RDV du jour (mois) */}
      <DayAppointmentsModal
        isOpen={!!selectedDay}
        onClose={() => setSelectedDay(null)}
        date={selectedDay}
        appointments={appointments}
        teachers={teachers}
        students={students}
        onDeleteAppointment={handleDeleteAppointment}
        onScheduleClick={handleScheduleClick}
        onChatClick={handleChatClick}
      />

      {/* Modal de gestion des RDV fixes */}
      <RecurringAppointmentsModal
        isOpen={!!selectedStudentForRecurring}
        onClose={() => setSelectedStudentForRecurring(null)}
        student={selectedStudentForRecurring}
        teachers={teachers}
        recurringAppointments={recurringAppointments}
        onSaveRecurring={handleSaveRecurring}
        onDuplicateToWeek={handleDuplicateToWeek}
      />

      {/* Modal de détail d'un RDV (jour/semaine) */}
      <AppointmentDetailModal
        isOpen={!!selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
        appointment={selectedAppointment}
        teachers={teachers}
        students={students}
        onDeleteAppointment={handleDeleteAppointment}
        onScheduleClick={handleScheduleClick}
        onChatClick={handleChatClick}
        onPrevious={currentAppointmentIndex > 0 ? () => navigateAppointment('prev') : undefined}
        onNext={currentAppointmentIndex < dayAppointmentsList.length - 1 ? () => navigateAppointment('next') : undefined}
      />

      <AddAppointmentModalSmart
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddAppointment}
        besoinsTypes={BESOINS_HANDICAP_MOTEUR}
      />

      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Planning Collaboratif</h1>
              <p className="text-sm text-gray-600 mt-1">
                Gestion des intervenants et bénéficiaires en situation de handicap moteur
              </p>
            </div>
            <div className="flex items-center gap-4">
              <ViewToggle view={view} onViewChange={setView} />
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Nouveau RDV
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel - Teachers avec horaires dynamiques */}
        {showTeachers && (
          <div className="w-72 border-r bg-white shadow-sm">
            <EnhancedPersonList
              type="teacher"
              persons={teachers}
              appointments={appointments}
              view={view}
              currentDate={currentDate}
              onScheduleClick={(id) => handleScheduleClick(id, 'teacher')}
              onChatClick={(id) => handleChatClick(id, 'teacher')}
              onPersonClick={handlePersonClick}
            />
          </div>
        )}

        {/* Control bar */}
        <div className="flex items-center justify-center bg-gray-100 px-2">
          <ControlBar
            showTeachers={showTeachers}
            showStudents={showStudents}
            onToggleTeachers={() => setShowTeachers(!showTeachers)}
            onToggleStudents={() => setShowStudents(!showStudents)}
          />
        </div>

        {/* Calendar view */}
        <div className="flex-1 p-6 overflow-hidden">
          {view === 'day' && (
            <EnhancedDayView
              appointments={appointments}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              showTeachers={showTeachers}
              showStudents={showStudents}
              besoinsTypes={BESOINS_HANDICAP_MOTEUR}
              onOpenDetail={openAppointmentDetail}
            />
          )}
          {view === 'week' && (
            <EnhancedWeekView
              appointments={appointments}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              showTeachers={showTeachers}
              showStudents={showStudents}
              besoinsTypes={BESOINS_HANDICAP_MOTEUR}
              onOpenDetail={openAppointmentDetail}
            />
          )}
          {view === 'month' && (
            <EnhancedMonthView
              appointments={appointments}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              showTeachers={showTeachers}
              showStudents={showStudents}
              onDayClick={handleDayClick}
              besoinsTypes={BESOINS_HANDICAP_MOTEUR}
            />
          )}
        </div>

        {/* Right panel - Students */}
        {showStudents && (
          <div className="w-72 border-l bg-white shadow-sm">
            <EnhancedPersonList
              type="student"
              persons={students}
              appointments={appointments}
              view={view}
              currentDate={currentDate}
              onScheduleClick={(id) => handleScheduleClick(id, 'student')}
              onChatClick={(id) => handleChatClick(id, 'student')}
              onRecurringClick={handleRecurringClick}
              onPersonClick={handlePersonClick}
            />
          </div>
        )}
      </div>

      {/* Bottom chatbot area */}
      <div className="h-80 border-t shadow-lg">
        <ChatBot 
          teachers={teachers} 
          students={students} 
          messages={chatbotMessages}
          onMessagesChange={setChatbotMessages}
        />
      </div>
    </div>
  );
}