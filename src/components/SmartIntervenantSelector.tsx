import React, { useState, useMemo, useEffect } from 'react';
import { ChevronDown, Star, MapPin, Clock, TrendingUp, Award, Check } from 'lucide-react';
import { Intervenant, Beneficiaire } from '../data/profiles';
import {
  recommendIntervenants,
  RecommendationResult,
  getRecommendationBadge,
} from '../utils/recommendationEngine';

interface SmartIntervenantSelectorProps {
  intervenants: Intervenant[];
  selectedBeneficiaire: Beneficiaire | null;
  selectedDate: Date | null;
  startHour: number;
  endHour: number;
  onSelect: (intervenant: Intervenant) => void;
  selectedIntervenantId?: number;
}

export function SmartIntervenantSelector({
  intervenants,
  selectedBeneficiaire,
  selectedDate,
  startHour,
  endHour,
  onSelect,
  selectedIntervenantId,
}: SmartIntervenantSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showDetails, setShowDetails] = useState<number | null>(null);

  // Calculer les recommandations
  const recommendations = useMemo(() => {
    if (!selectedBeneficiaire || !selectedDate) {
      return [];
    }

    return recommendIntervenants(
      intervenants,
      selectedBeneficiaire.id,
      selectedBeneficiaire,
      selectedDate,
      startHour,
      endHour
    );
  }, [intervenants, selectedBeneficiaire, selectedDate, startHour, endHour]);

  const selectedIntervenant = intervenants.find(
    (i) => i.id === selectedIntervenantId
  );

  if (!selectedBeneficiaire || !selectedDate) {
    return (
      <div className="w-full p-4 border rounded-lg bg-gray-50 text-gray-500 text-sm">
        Veuillez d'abord sélectionner un bénéficiaire, une date et un horaire pour voir les recommandations d'intervenants.
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Selector button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 border rounded-lg bg-white hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {selectedIntervenant ? (
            <>
              <div className={`w-3 h-3 rounded-full ${selectedIntervenant.color}`} />
              <span className="font-medium">
                {selectedIntervenant.firstName} {selectedIntervenant.lastName}
              </span>
              {recommendations.length > 0 && (
                <>
                  {(() => {
                    const rec = recommendations.find(
                      (r) => r.intervenant.id === selectedIntervenantId
                    );
                    if (rec) {
                      const badge = getRecommendationBadge(rec.score);
                      return (
                        <span className={`text-xs px-2 py-0.5 rounded-full text-white ${badge.color}`}>
                          {badge.label}
                        </span>
                      );
                    }
                    return null;
                  })()}
                </>
              )}
            </>
          ) : (
            <span className="text-gray-500">Sélectionner un intervenant recommandé...</span>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Recommendations dropdown */}
      {isOpen && (
        <div className="mt-2 border rounded-lg bg-white shadow-lg overflow-hidden max-h-96 overflow-y-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span className="font-semibold">Recommandations personnalisées</span>
            </div>
            <p className="text-xs text-blue-100 mt-1">
              Classés par pertinence pour {selectedBeneficiaire.firstName}{' '}
              {selectedBeneficiaire.lastName}
            </p>
          </div>

          {/* Recommendations list */}
          {recommendations.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              Aucun intervenant disponible pour ce créneau
            </div>
          ) : (
            <div className="divide-y">
              {recommendations.map((rec, index) => {
                const badge = getRecommendationBadge(rec.score);
                const isSelected = rec.intervenant.id === selectedIntervenantId;
                const isExpanded = showDetails === rec.intervenant.id;

                return (
                  <div key={rec.intervenant.id} className="hover:bg-gray-50">
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(rec.intervenant);
                        setIsOpen(false);
                      }}
                      className="w-full p-3 text-left"
                    >
                      <div className="flex items-start gap-3">
                        {/* Rank badge */}
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            index === 0
                              ? 'bg-yellow-400 text-yellow-900'
                              : index === 1
                              ? 'bg-gray-300 text-gray-700'
                              : index === 2
                              ? 'bg-orange-300 text-orange-900'
                              : 'bg-gray-200 text-gray-600'
                          }`}
                        >
                          {index + 1}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-2 h-2 rounded-full ${rec.intervenant.color}`} />
                            <span className="font-semibold">
                              {rec.intervenant.firstName} {rec.intervenant.lastName}
                            </span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-green-600" />
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-2">
                            <span className={`px-2 py-0.5 rounded-full text-white ${badge.color}`}>
                              Score: {rec.score.toFixed(0)}/100
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {rec.distance.toFixed(1)} km
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {rec.remainingWeeklyHours.toFixed(1)}h dispo
                            </span>
                            {!rec.isAvailable && (
                              <span className="text-red-600 font-medium">
                                ⚠ Non disponible
                              </span>
                            )}
                          </div>

                          {/* Specialties */}
                          <div className="flex flex-wrap gap-1 mb-2">
                            {rec.intervenant.specialites.map((spec, idx) => (
                              <span
                                key={idx}
                                className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>

                          {/* Toggle details button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowDetails(isExpanded ? null : rec.intervenant.id);
                            }}
                            className="text-xs text-blue-600 hover:underline"
                          >
                            {isExpanded ? 'Masquer les détails' : 'Voir les détails'}
                          </button>

                          {/* Detailed breakdown */}
                          {isExpanded && (
                            <div className="mt-3 p-3 bg-gray-50 rounded space-y-2" onClick={(e) => e.stopPropagation()}>
                              <div className="text-xs font-semibold text-gray-700 mb-2">
                                Détails du score :
                              </div>
                              
                              <ScoreBar
                                label="Compatibilité"
                                score={rec.breakdown.compatibility}
                                color="bg-green-500"
                              />
                              <ScoreBar
                                label="Compétences"
                                score={rec.breakdown.specialtyMatch}
                                color="bg-blue-500"
                              />
                              <ScoreBar
                                label="Charge de travail"
                                score={rec.breakdown.workload}
                                color="bg-purple-500"
                              />
                              <ScoreBar
                                label="Proximité"
                                score={rec.breakdown.proximity}
                                color="bg-orange-500"
                              />
                              <ScoreBar
                                label="Disponibilité"
                                score={rec.breakdown.availability}
                                color="bg-cyan-500"
                              />

                              <div className="text-xs text-gray-600 mt-3 pt-2 border-t">
                                <div className="flex items-center gap-1 mb-1">
                                  <Award className="w-3 h-3" />
                                  <span className="font-medium">Expérience:</span>{' '}
                                  {rec.intervenant.experienceYears} ans
                                </div>
                                <div className="flex items-center gap-1">
                                  <TrendingUp className="w-3 h-3" />
                                  <span className="font-medium">Heures restantes:</span>{' '}
                                  {rec.remainingWeeklyHours.toFixed(1)}h/semaine,{' '}
                                  {rec.remainingMonthlyHours}h/mois
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Component for score breakdown bars
function ScoreBar({
  label,
  score,
  color,
}: {
  label: string;
  score: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium">{score.toFixed(0)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div
          className={`${color} h-1.5 rounded-full transition-all`}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
    </div>
  );
}