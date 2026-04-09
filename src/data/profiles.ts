// Types de données pour les profils

export interface Location {
  address: string;
  city: string;
  postalCode: string;
  latitude: number;
  longitude: number;
}

export interface TimeSlot {
  day: number; // 0 = Dimanche, 1 = Lundi, etc.
  startHour: number;
  endHour: number;
}

export interface WorkingHours {
  weeklyHours: number; // Heures travaillées cette semaine (max 32.5)
  monthlyHours: number; // Heures travaillées ce mois (max 130)
  maxWeeklyHours: number;
  maxMonthlyHours: number;
}

export interface Intervenant {
  id: number;
  firstName: string;
  lastName: string;
  location: Location;
  compatibleBeneficiaries: number[]; // IDs des bénéficiaires compatibles
  workingHours: WorkingHours;
  availabilities: TimeSlot[]; // Créneaux de disponibilité
  color: string;
  status: 'available' | 'busy' | 'partially';
  specialites: string[]; // Spécialités en rééducation et handicap moteur
  experienceYears: number;
  email: string;
  phone: string;
}

export interface Beneficiaire {
  id: number;
  firstName: string;
  lastName: string;
  location: Location;
  color: string;
  status: 'available' | 'busy' | 'partially';
  besoins: string[]; // Besoins spécifiques en rééducation
  pathologie: string; // Description de la pathologie/handicap
  email: string;
  phone: string;
  tuteur?: {
    name: string;
    phone: string;
    email: string;
  };
  preferredSchedule: TimeSlot[]; // Créneaux préférés
}

// Données des intervenants
export const intervenants: Intervenant[] = [
  {
    id: 1,
    firstName: 'Ahmed',
    lastName: 'Benali',
    location: {
      address: '15 Rue de la République',
      city: 'Lyon',
      postalCode: '69002',
      latitude: 45.7640,
      longitude: 4.8357
    },
    compatibleBeneficiaries: [1, 2, 3, 5],
    workingHours: {
      weeklyHours: 18.5,
      monthlyHours: 74,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 1, startHour: 9, endHour: 12 },
      { day: 1, startHour: 14, endHour: 18 },
      { day: 2, startHour: 9, endHour: 12 },
      { day: 3, startHour: 14, endHour: 18 },
      { day: 4, startHour: 9, endHour: 17 },
      { day: 5, startHour: 9, endHour: 12 },
    ],
    color: 'bg-amber-500',
    status: 'available',
    specialites: ['Kinésithérapie', 'Rééducation locomotrice'],
    experienceYears: 8,
    email: 'ahmed.benali@reprohandi.fr',
    phone: '06 12 34 56 78'
  },
  {
    id: 2,
    firstName: 'Sarah',
    lastName: 'Dubois',
    location: {
      address: '42 Avenue Jean Jaurès',
      city: 'Lyon',
      postalCode: '69007',
      latitude: 45.7520,
      longitude: 4.8420
    },
    compatibleBeneficiaries: [1, 2, 4, 5],
    workingHours: {
      weeklyHours: 28.0,
      monthlyHours: 112,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 1, startHour: 10, endHour: 16 },
      { day: 2, startHour: 10, endHour: 16 },
      { day: 3, startHour: 10, endHour: 16 },
      { day: 4, startHour: 14, endHour: 19 },
      { day: 5, startHour: 10, endHour: 15 },
    ],
    color: 'bg-teal-500',
    status: 'busy',
    specialites: ['Ergothérapie', 'Adaptation du logement'],
    experienceYears: 5,
    email: 'sarah.dubois@reprohandi.fr',
    phone: '06 23 45 67 89'
  },
  {
    id: 3,
    firstName: 'Hassan',
    lastName: 'Alami',
    location: {
      address: '8 Place Bellecour',
      city: 'Lyon',
      postalCode: '69002',
      latitude: 45.7580,
      longitude: 4.8320
    },
    compatibleBeneficiaries: [2, 3, 4],
    workingHours: {
      weeklyHours: 15.0,
      monthlyHours: 60,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 1, startHour: 8, endHour: 12 },
      { day: 2, startHour: 8, endHour: 14 },
      { day: 3, startHour: 13, endHour: 17 },
      { day: 4, startHour: 8, endHour: 12 },
      { day: 5, startHour: 14, endHour: 18 },
      { day: 6, startHour: 9, endHour: 13 },
    ],
    color: 'bg-purple-500',
    status: 'partially',
    specialites: ['Équitation adaptée', 'Activité physique adaptée'],
    experienceYears: 12,
    email: 'hassan.alami@reprohandi.fr',
    phone: '06 34 56 78 90'
  },
  {
    id: 4,
    firstName: 'Fatima',
    lastName: 'Mansouri',
    location: {
      address: '23 Cours Gambetta',
      city: 'Lyon',
      postalCode: '69003',
      latitude: 45.7610,
      longitude: 4.8440
    },
    compatibleBeneficiaries: [1, 3, 4, 5],
    workingHours: {
      weeklyHours: 12.5,
      monthlyHours: 50,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 1, startHour: 14, endHour: 19 },
      { day: 2, startHour: 14, endHour: 19 },
      { day: 3, startHour: 9, endHour: 18 },
      { day: 4, startHour: 14, endHour: 19 },
      { day: 5, startHour: 14, endHour: 19 },
    ],
    color: 'bg-rose-500',
    status: 'available',
    specialites: ['Psychomotricité', 'Soutien psychologique'],
    experienceYears: 6,
    email: 'fatima.mansouri@reprohandi.fr',
    phone: '06 45 67 89 01'
  },
  {
    id: 5,
    firstName: 'Omar',
    lastName: 'Farah',
    location: {
      address: '56 Rue de la Part-Dieu',
      city: 'Lyon',
      postalCode: '69003',
      latitude: 45.7630,
      longitude: 4.8550
    },
    compatibleBeneficiaries: [1, 2, 3, 4, 5],
    workingHours: {
      weeklyHours: 25.0,
      monthlyHours: 100,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 1, startHour: 9, endHour: 18 },
      { day: 2, startHour: 9, endHour: 18 },
      { day: 3, startHour: 9, endHour: 13 },
      { day: 4, startHour: 9, endHour: 18 },
      { day: 5, startHour: 9, endHour: 18 },
    ],
    color: 'bg-cyan-500',
    status: 'busy',
    specialites: ['Balnéothérapie', 'Massage thérapeutique'],
    experienceYears: 10,
    email: 'omar.farah@reprohandi.fr',
    phone: '06 56 78 90 12'
  },
  {
    id: 6,
    firstName: 'Nadia',
    lastName: 'Kouachi',
    location: {
      address: '12 Quai Victor Augagneur',
      city: 'Lyon',
      postalCode: '69003',
      latitude: 45.7590,
      longitude: 4.8420
    },
    compatibleBeneficiaries: [2, 4, 5],
    workingHours: {
      weeklyHours: 8.0,
      monthlyHours: 32,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 2, startHour: 10, endHour: 14 },
      { day: 3, startHour: 14, endHour: 18 },
      { day: 5, startHour: 10, endHour: 16 },
      { day: 6, startHour: 9, endHour: 12 },
    ],
    color: 'bg-emerald-500',
    status: 'available',
    specialites: ['Orthophonie', 'Accompagnement scolaire'],
    experienceYears: 4,
    email: 'nadia.kouachi@reprohandi.fr',
    phone: '06 67 89 01 23'
  },
  {
    id: 7,
    firstName: 'Karim',
    lastName: 'Belkacem',
    location: {
      address: '34 Rue Garibaldi',
      city: 'Lyon',
      postalCode: '69006',
      latitude: 45.7670,
      longitude: 4.8490
    },
    compatibleBeneficiaries: [1, 3, 5],
    workingHours: {
      weeklyHours: 20.0,
      monthlyHours: 80,
      maxWeeklyHours: 32.5,
      maxMonthlyHours: 130
    },
    availabilities: [
      { day: 1, startHour: 8, endHour: 13 },
      { day: 2, startHour: 14, endHour: 20 },
      { day: 3, startHour: 8, endHour: 13 },
      { day: 4, startHour: 14, endHour: 20 },
      { day: 6, startHour: 10, endHour: 16 },
    ],
    color: 'bg-indigo-500',
    status: 'partially',
    specialites: ['Conseil technique orthopédique', 'Transport adapté'],
    experienceYears: 7,
    email: 'karim.belkacem@reprohandi.fr',
    phone: '06 78 90 12 34'
  }
];

// Données des bénéficiaires
export const beneficiaires: Beneficiaire[] = [
  {
    id: 1,
    firstName: 'Ali',
    lastName: 'Hassan',
    location: {
      address: '28 Rue du Plat',
      city: 'Lyon',
      postalCode: '69002',
      latitude: 45.7595,
      longitude: 4.8330
    },
    color: 'bg-blue-500',
    status: 'available',
    besoins: ['Kinésithérapie', 'Rééducation locomotrice'],
    pathologie: 'Paraplégie traumatique suite à accident de la route',
    email: 'ali.hassan@email.fr',
    phone: '06 11 22 33 44',
    tuteur: {
      name: 'Mohamed Hassan (père)',
      phone: '06 55 66 77 88',
      email: 'mohamed.hassan@email.fr'
    },
    preferredSchedule: [
      { day: 1, startHour: 14, endHour: 18 },
      { day: 3, startHour: 14, endHour: 18 },
      { day: 5, startHour: 9, endHour: 12 },
    ]
  },
  {
    id: 2,
    firstName: 'Amira',
    lastName: 'Khalil',
    location: {
      address: '67 Avenue Maréchal Foch',
      city: 'Lyon',
      postalCode: '69006',
      latitude: 45.7690,
      longitude: 4.8430
    },
    color: 'bg-rose-500',
    status: 'busy',
    besoins: ['Ergothérapie', 'Orthophonie'],
    pathologie: 'Infirmité motrice cérébrale (IMC) spastique',
    email: 'amira.khalil@email.fr',
    phone: '06 22 33 44 55',
    tuteur: {
      name: 'Samia Khalil (mère)',
      phone: '06 66 77 88 99',
      email: 'samia.khalil@email.fr'
    },
    preferredSchedule: [
      { day: 2, startHour: 10, endHour: 12 },
      { day: 4, startHour: 14, endHour: 16 },
      { day: 6, startHour: 9, endHour: 11 },
    ]
  },
  {
    id: 3,
    firstName: 'Mohamed',
    lastName: 'Ali',
    location: {
      address: '91 Cours Lafayette',
      city: 'Lyon',
      postalCode: '69003',
      latitude: 45.7620,
      longitude: 4.8460
    },
    color: 'bg-purple-500',
    status: 'available',
    besoins: ['Équitation adaptée', 'Psychomotricité'],
    pathologie: 'Sclérose en plaques (SEP) - forme rémittente',
    email: 'mohamed.ali@email.fr',
    phone: '06 33 44 55 66',
    preferredSchedule: [
      { day: 1, startHour: 9, endHour: 11 },
      { day: 3, startHour: 14, endHour: 16 },
      { day: 5, startHour: 14, endHour: 17 },
    ]
  },
  {
    id: 4,
    firstName: 'Layla',
    lastName: 'Ahmed',
    location: {
      address: '5 Place des Terreaux',
      city: 'Lyon',
      postalCode: '69001',
      latitude: 45.7675,
      longitude: 4.8345
    },
    color: 'bg-cyan-500',
    status: 'partially',
    besoins: ['Conseil technique orthopédique', 'Adaptation du logement'],
    pathologie: 'Amputation membre inférieur gauche - prothèse en cours',
    email: 'layla.ahmed@email.fr',
    phone: '06 44 55 66 77',
    tuteur: {
      name: 'Ahmed Benkirane (frère)',
      phone: '06 99 00 11 22',
      email: 'ahmed.benkirane@email.fr'
    },
    preferredSchedule: [
      { day: 2, startHour: 14, endHour: 17 },
      { day: 4, startHour: 14, endHour: 17 },
      { day: 5, startHour: 10, endHour: 13 },
    ]
  },
  {
    id: 5,
    firstName: 'Yusuf',
    lastName: 'Hassan',
    location: {
      address: '18 Montée de la Grande Côte',
      city: 'Lyon',
      postalCode: '69001',
      latitude: 45.7700,
      longitude: 4.8290
    },
    color: 'bg-emerald-500',
    status: 'available',
    besoins: ['Balnéothérapie', 'Massage thérapeutique'],
    pathologie: 'Arthrogrypose multiple congénitale (AMC)',
    email: 'yusuf.hassan@email.fr',
    phone: '06 55 66 77 88',
    tuteur: {
      name: 'Latifa Hassan (mère)',
      phone: '06 11 22 33 44',
      email: 'latifa.hassan@email.fr'
    },
    preferredSchedule: [
      { day: 1, startHour: 14, endHour: 18 },
      { day: 3, startHour: 9, endHour: 12 },
      { day: 4, startHour: 14, endHour: 18 },
    ]
  },
  {
    id: 6,
    firstName: 'Samira',
    lastName: 'Benkirane',
    location: {
      address: '44 Rue de Marseille',
      city: 'Lyon',
      postalCode: '69007',
      latitude: 45.7540,
      longitude: 4.8380
    },
    color: 'bg-violet-500',
    status: 'available',
    besoins: ['Soutien psychologique', 'Intégration socioprofessionnelle'],
    pathologie: 'Syndrome de Guillain-Barré en récupération',
    email: 'samira.benkirane@email.fr',
    phone: '06 66 77 88 99',
    preferredSchedule: [
      { day: 2, startHour: 10, endHour: 13 },
      { day: 4, startHour: 15, endHour: 18 },
      { day: 5, startHour: 14, endHour: 17 },
    ]
  }
];