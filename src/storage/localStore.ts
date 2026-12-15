import { createSeedAppData, SEED_PLACES, SEED_TIPS } from '../data/seedData';
import type { AppDataState } from '../types/health';

const STORAGE_KEY = 'saude_mais_60_registros_v1';

export function loadAppData(): AppDataState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createSeedAppData();
      saveAppData(initial);
      return initial;
    }

    const parsed = JSON.parse(raw) as Partial<AppDataState>;
    return {
      userName: typeof parsed.userName === 'string' && parsed.userName.trim() ? parsed.userName : 'Maria',
      medicationDays: Array.isArray(parsed.medicationDays) ? parsed.medicationDays : [],
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
      places: Array.isArray(parsed.places) ? parsed.places : SEED_PLACES.map((p) => ({ ...p })),
      tips: Array.isArray(parsed.tips) ? parsed.tips : SEED_TIPS.map((t) => ({ ...t })),
      caregiverAlerts: Array.isArray(parsed.caregiverAlerts) ? parsed.caregiverAlerts : [],
      lastClearedAt: typeof parsed.lastClearedAt === 'string' ? parsed.lastClearedAt : null,
    };
  } catch {
    const fallback = createSeedAppData();
    return fallback;
  }
}

export function saveAppData(data: AppDataState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota or private browsing restriction; state remains active in memory.
  }
}

export function clearAllUserRecords(): AppDataState {
  const emptyState: AppDataState = {
    userName: 'Maria',
    medicationDays: [],
    appointments: [],
    places: SEED_PLACES.map((place) => ({
      ...place,
      features: place.features.map((f) => ({ ...f })),
      isFavorite: false,
    })),
    tips: SEED_TIPS.map((tip) => ({ ...tip, read: false })),
    caregiverAlerts: [],
    lastClearedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyState));
  } catch {
    // Ignore storage errors in restricted environments.
  }

  return emptyState;
}

export function restoreExampleData(): AppDataState {
  const seeded = createSeedAppData();
  saveAppData(seeded);
  return seeded;
}
