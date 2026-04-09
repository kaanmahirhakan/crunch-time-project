import React, { useState } from 'react';
import { X, Calendar, Clock, User, Users } from 'lucide-react';
import { intervenants, beneficiaires } from '../data/profiles';
import { SmartIntervenantSelector } from './SmartIntervenantSelector';

interface AddAppointmentModalSmartProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (appointment: any) => void;
}

export function AddAppointmentModalSmart({
  isOpen,
  onClose,
  onAdd,
}: AddAppointmentModalSmartProps) {
  const [selectedBeneficiaireId, setSelectedBeneficiaireId] = useState<number | null>(null);
  const [selectedIntervenantId, setSelectedIntervenantId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [startHour, setStartHour] = useState(9);
  const [endHour, setEndHour] = useState(10);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const selectedBeneficiaire = beneficiaires.find((b) => b.id === selectedBeneficiaireId);
  const selectedIntervenant = intervenants.find((i) => i.id === selectedIntervenantId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedBeneficiaire || !selectedIntervenant || !selectedDate) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const newAppointment = {
      teacherId: selectedIntervenant.id,
      studentId: selectedBeneficiaire.id,
      teacherName: `${selectedIntervenant.firstName} ${selectedIntervenant.lastName}`,
      studentName: `${selectedBeneficiaire.firstName} ${selectedBeneficiaire.lastName}`,
      date: selectedDate,
      startHour,
      endHour,
      notes,
      teacherColor: selectedIntervenant.color,
      studentColor: selectedBeneficiaire.color,
    };

    onAdd(newAppointment);
    handleClose();
  };

  const handleClose = () => {
    setSelectedBeneficiaireId(null);
    setSelectedIntervenantId(null);
    setSelectedDate(null);
    setStartHour(9);
    setEndHour(10);
    setNotes('');
    onClose();
  };

  const formatDateForInput = (date: Date | null) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value) {
      setSelectedDate(new Date(value));
    } else {
      setSelectedDate(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-blue-600 to-blue-700">
          <h2 className="text-xl font-semibold text-white">
            Nouveau Rendez-vous avec Recommandations
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Step 1: Select Beneficiaire */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Users className="w-4 h-4" />
              Bénéficiaire
              <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedBeneficiaireId || ''}
              onChange={(e) => setSelectedBeneficiaireId(Number(e.target.value) || null)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Sélectionner un bénéficiaire...</option>
              {beneficiaires.map((beneficiaire) => (
                <option key={beneficiaire.id} value={beneficiaire.id}>
                  {beneficiaire.firstName} {beneficiaire.lastName} - {beneficiaire.location.city}
                </option>
              ))}
            </select>
            {selectedBeneficiaire && (
              <div className="mt-2 p-3 bg-blue-50 rounded-lg text-sm">
                <div className="font-medium text-blue-900 mb-1">
                  Besoins : {selectedBeneficiaire.besoins.join(', ')}
                </div>
                <div className="text-blue-700">
                  📍 {selectedBeneficiaire.location.address}, {selectedBeneficiaire.location.city}
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Select Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4" />
                Date
                <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formatDateForInput(selectedDate)}
                onChange={handleDateChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4" />
                Début
                <span className="text-red-500">*</span>
              </label>
              <select
                value={startHour}
                onChange={(e) => setStartHour(Number(e.target.value))}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {Array.from({ length: 14 }, (_, i) => i + 8).map((hour) => (
                  <option key={hour} value={hour}>
                    {hour}:00
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4" />
                Fin
                <span className="text-red-500">*</span>
              </label>
              <select
                value={endHour}
                onChange={(e) => setEndHour(Number(e.target.value))}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {Array.from({ length: 14 }, (_, i) => i + 8).map((hour) => (
                  <option key={hour} value={hour} disabled={hour <= startHour}>
                    {hour}:00
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 3: Smart Intervenant Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4" />
              Intervenant Recommandé
              <span className="text-red-500">*</span>
            </label>
            <SmartIntervenantSelector
              intervenants={intervenants}
              selectedBeneficiaire={selectedBeneficiaire || null}
              selectedDate={selectedDate}
              startHour={startHour}
              endHour={endHour}
              onSelect={(intervenant) => setSelectedIntervenantId(intervenant.id)}
              selectedIntervenantId={selectedIntervenantId || undefined}
            />
          </div>

          {/* Notes */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Ajouter des notes pour ce rendez-vous..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Summary */}
          {selectedBeneficiaire && selectedIntervenant && selectedDate && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="font-semibold text-green-900 mb-2">Récapitulatif :</div>
              <div className="text-sm text-green-800 space-y-1">
                <div>
                  👤 <strong>Bénéficiaire :</strong> {selectedBeneficiaire.firstName}{' '}
                  {selectedBeneficiaire.lastName}
                </div>
                <div>
                  👨‍🏫 <strong>Intervenant :</strong> {selectedIntervenant.firstName}{' '}
                  {selectedIntervenant.lastName}
                </div>
                <div>
                  📅 <strong>Date :</strong>{' '}
                  {selectedDate.toLocaleDateString('fr-FR', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
                <div>
                  🕐 <strong>Horaire :</strong> {startHour}:00 - {endHour}:00 (
                  {endHour - startHour}h)
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Créer le rendez-vous
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}