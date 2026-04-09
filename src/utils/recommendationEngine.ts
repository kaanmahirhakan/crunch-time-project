import { Intervenant, Beneficiaire, TimeSlot } from '../data/profiles';

// Calcul de la distance entre deux points géographiques (formule de Haversine)
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Rayon de la Terre en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Vérifier si un intervenant est disponible pour un créneau donné
function isAvailableForSlot(
  intervenant: Intervenant,
  day: number,
  startHour: number,
  endHour: number
): boolean {
  return intervenant.availabilities.some(
    (slot) =>
      slot.day === day &&
      slot.startHour <= startHour &&
      slot.endHour >= endHour
  );
}

// Calculer le score de disponibilité (capacité restante)
function calculateAvailabilityScore(intervenant: Intervenant): number {
  const weeklyCapacity = intervenant.workingHours.maxWeeklyHours - intervenant.workingHours.weeklyHours;
  const monthlyCapacity = intervenant.workingHours.maxMonthlyHours - intervenant.workingHours.monthlyHours;
  
  // Normaliser sur 100
  const weeklyScore = (weeklyCapacity / intervenant.workingHours.maxWeeklyHours) * 50;
  const monthlyScore = (monthlyCapacity / intervenant.workingHours.maxMonthlyHours) * 50;
  
  return weeklyScore + monthlyScore;
}

// Calculer le score de compatibilité des compétences
function calculateSpecialtyMatch(
  intervenant: Intervenant,
  beneficiaire: Beneficiaire
): number {
  if (!beneficiaire.needs || !intervenant.specialties) return 50;
  
  const matchingSpecialties = intervenant.specialties.filter((specialty) =>
    beneficiaire.needs.some((need) =>
      specialty.toLowerCase().includes(need.toLowerCase()) ||
      need.toLowerCase().includes(specialty.toLowerCase())
    )
  );
  
  // Normaliser sur 100
  return (matchingSpecialties.length / Math.max(beneficiaire.needs.length, 1)) * 100;
}

// Calculer le score de proximité géographique
function calculateProximityScore(
  intervenant: Intervenant,
  beneficiaire: Beneficiaire
): number {
  const distance = calculateDistance(
    intervenant.location.latitude,
    intervenant.location.longitude,
    beneficiaire.location.latitude,
    beneficiaire.location.longitude
  );
  
  // Score décroissant avec la distance (max 100 pour 0km, 0 pour >20km)
  if (distance >= 20) return 0;
  return ((20 - distance) / 20) * 100;
}

// Calculer le score d'alignement avec les créneaux préférés du bénéficiaire
function calculateScheduleAlignmentScore(
  intervenant: Intervenant,
  beneficiaire: Beneficiaire,
  requestedDay: number,
  requestedStartHour: number,
  requestedEndHour: number
): number {
  // Vérifier si le créneau demandé correspond aux préférences du bénéficiaire
  const isPreferred = beneficiaire.preferredSchedule?.some(
    (slot) =>
      slot.day === requestedDay &&
      slot.startHour <= requestedStartHour &&
      slot.endHour >= requestedEndHour
  );
  
  return isPreferred ? 100 : 50;
}

// Interface pour le résultat de recommandation
export interface RecommendationResult {
  intervenant: Intervenant;
  score: number;
  breakdown: {
    compatibility: number;
    availability: number;
    workload: number;
    proximity: number;
    specialtyMatch: number;
    scheduleAlignment: number;
  };
  distance: number;
  isAvailable: boolean;
  remainingWeeklyHours: number;
  remainingMonthlyHours: number;
}

// Fonction principale de recommandation
export function recommendIntervenants(
  intervenants: Intervenant[],
  beneficiaireId: number,
  beneficiaire: Beneficiaire,
  selectedDate: Date,
  startHour: number,
  endHour: number
): RecommendationResult[] {
  const day = selectedDate.getDay();
  const duration = endHour - startHour;

  const recommendations = intervenants
    .map((intervenant) => {
      // 1. Vérifier la compatibilité de base
      const isCompatible = intervenant.compatibleBeneficiaries.includes(beneficiaireId);
      if (!isCompatible) {
        return null; // Exclure les intervenants non compatibles
      }

      // 2. Vérifier la disponibilité pour le créneau
      const isAvailable = isAvailableForSlot(intervenant, day, startHour, endHour);
      
      // 3. Vérifier la capacité horaire
      const canAcceptWeekly = intervenant.workingHours.weeklyHours + duration <= intervenant.workingHours.maxWeeklyHours;
      const canAcceptMonthly = intervenant.workingHours.monthlyHours + duration <= intervenant.workingHours.maxMonthlyHours;
      const hasCapacity = canAcceptWeekly && canAcceptMonthly;

      // Calculer les différents scores
      const availabilityScore = calculateAvailabilityScore(intervenant);
      const specialtyMatchScore = calculateSpecialtyMatch(intervenant, beneficiaire);
      const proximityScore = calculateProximityScore(intervenant, beneficiaire);
      const scheduleAlignmentScore = calculateScheduleAlignmentScore(
        intervenant,
        beneficiaire,
        day,
        startHour,
        endHour
      );

      // Score de charge de travail (prioriser ceux avec moins d'heures)
      const workloadScore = 100 - ((intervenant.workingHours.weeklyHours / intervenant.workingHours.maxWeeklyHours) * 100);

      // Calculer le score total pondéré
      const compatibilityScore = isCompatible ? 100 : 0;
      const availabilityPenalty = isAvailable ? 0 : -50;
      const capacityPenalty = hasCapacity ? 0 : -30;

      const totalScore =
        compatibilityScore * 0.25 +
        availabilityScore * 0.15 +
        workloadScore * 0.20 +
        proximityScore * 0.15 +
        specialtyMatchScore * 0.20 +
        scheduleAlignmentScore * 0.05 +
        availabilityPenalty +
        capacityPenalty;

      const distance = calculateDistance(
        intervenant.location.latitude,
        intervenant.location.longitude,
        beneficiaire.location.latitude,
        beneficiaire.location.longitude
      );

      return {
        intervenant,
        score: Math.max(0, totalScore),
        breakdown: {
          compatibility: compatibilityScore,
          availability: availabilityScore,
          workload: workloadScore,
          proximity: proximityScore,
          specialtyMatch: specialtyMatchScore,
          scheduleAlignment: scheduleAlignmentScore,
        },
        distance,
        isAvailable,
        remainingWeeklyHours: intervenant.workingHours.maxWeeklyHours - intervenant.workingHours.weeklyHours,
        remainingMonthlyHours: intervenant.workingHours.maxMonthlyHours - intervenant.workingHours.monthlyHours,
      };
    })
    .filter((result): result is RecommendationResult => result !== null)
    .sort((a, b) => b.score - a.score); // Trier par score décroissant

  return recommendations;
}

// Fonction pour formater les recommandations en texte lisible
export function formatRecommendation(result: RecommendationResult): string {
  const { intervenant, score, distance, isAvailable, remainingWeeklyHours } = result;
  
  const status = isAvailable ? '✓ Disponible' : '✗ Non disponible';
  const distanceText = `${distance.toFixed(1)} km`;
  const hoursText = `${remainingWeeklyHours.toFixed(1)}h restantes cette semaine`;
  
  return `${intervenant.firstName} ${intervenant.lastName} - Score: ${score.toFixed(0)}/100 - ${status} - ${distanceText} - ${hoursText}`;
}

// Fonction pour obtenir un badge de recommandation
export function getRecommendationBadge(score: number): {
  label: string;
  color: string;
} {
  if (score >= 80) {
    return { label: 'Excellent match', color: 'bg-green-500' };
  } else if (score >= 60) {
    return { label: 'Bon match', color: 'bg-blue-500' };
  } else if (score >= 40) {
    return { label: 'Match acceptable', color: 'bg-yellow-500' };
  } else {
    return { label: 'Match faible', color: 'bg-gray-500' };
  }
}
