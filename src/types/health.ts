export type AppRoute = 'inicio' | 'remedios' | 'consultas' | 'lugares' | 'dicas';

export type DayPeriod = 'Manhã' | 'À tarde' | 'À noite';

export type PillVisualShape = 'oval-branco' | 'redondo-amarelo' | 'capsula-verde';

export interface MedicationDose {
  id: string;
  name: string;
  time: string;
  period: DayPeriod;
  periodLabel: string;
  description: string;
  instruction: string;
  pillShape: PillVisualShape;
  taken: boolean;
  takenAt?: string;
}

export interface MedicationDay {
  id: string;
  dateISO: string;
  shortLabel: string;
  fullLabel: string;
  isToday: boolean;
  doses: MedicationDose[];
}

export interface Appointment {
  id: string;
  dayHeading: string;
  dateISO: string;
  time: string;
  specialty: string;
  doctorOrPlace: string;
  address: string;
  accessibilityNote: string;
  accessibilityIcon: 'accessible' | 'taxi';
  referenceNote: string;
  reminderEnabled: boolean;
  isPrimaryHighlight?: boolean;
}

export type PlaceCategory = 'todos' | 'pracas' | 'academia' | 'farmacias' | 'posto';

export interface AccessiblePlace {
  id: string;
  category: Exclude<PlaceCategory, 'todos'>;
  categoryLabel: string;
  name: string;
  distanceLabel: string;
  features: Array<{
    label: string;
    icon: 'accessible' | 'chair' | 'wc';
  }>;
  routeSteps: string;
  isFavorite: boolean;
}

export interface HealthTip {
  id: string;
  category: string;
  shortTitle: string;
  title: string;
  body: string;
  practicalTip: string;
  illustrationKey: 'hidratacao' | 'caminhada' | 'memoria';
  read: boolean;
}

export interface CaregiverAlert {
  id: string;
  message: string;
  createdAt: string;
}

export interface AppDataState {
  userName: string;
  medicationDays: MedicationDay[];
  appointments: Appointment[];
  places: AccessiblePlace[];
  tips: HealthTip[];
  caregiverAlerts: CaregiverAlert[];
  lastClearedAt: string | null;
}
