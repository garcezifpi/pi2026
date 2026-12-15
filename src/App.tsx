import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { DashboardPage } from './pages/DashboardPage';
import { MedicationsPage } from './pages/MedicationsPage';
import { PlacesPage } from './pages/PlacesPage';
import { TipsPage } from './pages/TipsPage';
import {
  clearAllUserRecords,
  loadAppData,
  restoreExampleData,
  saveAppData,
} from './storage/localStore';
import type { AppDataState, AppRoute, Appointment, MedicationDose } from './types/health';
import { getCurrentHourMinute } from './utils/speech';

export default function App() {
  const [appData, setAppData] = useState<AppDataState>(() => loadAppData());
  const [activeRoute, setActiveRoute] = useState<AppRoute>('inicio');
  const [selectedTipIndex, setSelectedTipIndex] = useState(0);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [dataClearedNotice, setDataClearedNotice] = useState(false);

  useEffect(() => {
    saveAppData(appData);
  }, [appData]);

  const handleNavigate = useCallback((route: AppRoute, tipIndex?: number) => {
    if (typeof tipIndex === 'number') {
      setSelectedTipIndex(tipIndex);
    }
    setActiveRoute(route);
    window.scrollTo(0, 0);
  }, []);

  const handleToggleDose = useCallback((dayId: string, doseId: string) => {
    const nowTime = getCurrentHourMinute();
    setAppData((prev) => ({
      ...prev,
      medicationDays: prev.medicationDays.map((day) => {
        if (day.id !== dayId) return day;
        return {
          ...day,
          doses: day.doses.map((dose) => {
            if (dose.id !== doseId) return dose;
            const nextTaken = !dose.taken;
            return {
              ...dose,
              taken: nextTaken,
              takenAt: nextTaken ? nowTime : undefined,
            };
          }),
        };
      }),
    }));
  }, []);

  const handleAddDose = useCallback(
    (dayId: string, newDose: Omit<MedicationDose, 'id' | 'taken'>) => {
      const id = `med-${Date.now()}`;
      setAppData((prev) => ({
        ...prev,
        medicationDays: prev.medicationDays.map((day) => {
          if (day.id !== dayId) return day;
          const updatedDoses = [
            ...day.doses,
            { ...newDose, id, taken: false },
          ].sort((a, b) => a.time.localeCompare(b.time));
          return { ...day, doses: updatedDoses };
        }),
      }));
      setDataClearedNotice(false);
    },
    []
  );

  const handleRequestCaregiverHelp = useCallback(() => {
    const nowTime = getCurrentHourMinute();
    setAppData((prev) => ({
      ...prev,
      caregiverAlerts: [
        {
          id: `alert-${Date.now()}`,
          message: 'Solicitação de ajuda enviada para a cuidadora Ana.',
          createdAt: nowTime,
        },
        ...prev.caregiverAlerts,
      ],
    }));
  }, []);

  const handleToggleAppointmentReminder = useCallback((appointmentId: string) => {
    setAppData((prev) => ({
      ...prev,
      appointments: prev.appointments.map((apt) =>
        apt.id === appointmentId
          ? { ...apt, reminderEnabled: !apt.reminderEnabled }
          : apt
      ),
    }));
  }, []);

  const handleAddAppointment = useCallback(
    (newAppointment: Omit<Appointment, 'id' | 'reminderEnabled'>) => {
      const id = `apt-${Date.now()}`;
      setAppData((prev) => ({
        ...prev,
        appointments: [
          ...prev.appointments,
          { ...newAppointment, id, reminderEnabled: false },
        ],
      }));
      setDataClearedNotice(false);
    },
    []
  );

  const handleToggleFavoritePlace = useCallback((placeId: string) => {
    setAppData((prev) => ({
      ...prev,
      places: prev.places.map((place) =>
        place.id === placeId
          ? { ...place, isFavorite: !place.isFavorite }
          : place
      ),
    }));
  }, []);

  const handleMarkTipRead = useCallback((tipId: string) => {
    setAppData((prev) => {
      const target = prev.tips.find((t) => t.id === tipId);
      if (!target || target.read) return prev;
      return {
        ...prev,
        tips: prev.tips.map((t) => (t.id === tipId ? { ...t, read: true } : t)),
      };
    });
  }, []);

  const handleConfirmDeleteAll = useCallback(() => {
    const cleared = clearAllUserRecords();
    setAppData(cleared);
    setDeleteModalOpen(false);
    setDataClearedNotice(true);
    window.scrollTo(0, 0);
  }, []);

  const handleRestoreExampleData = useCallback(() => {
    const restored = restoreExampleData();
    setAppData(restored);
    setDataClearedNotice(false);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {activeRoute === 'inicio' && (
        <DashboardPage
          data={appData}
          dataClearedNotice={dataClearedNotice}
          onNavigate={handleNavigate}
          onConfirmDose={handleToggleDose}
          onRequestDeleteAll={() => setDeleteModalOpen(true)}
          onRestoreExampleData={handleRestoreExampleData}
        />
      )}

      {activeRoute === 'remedios' && (
        <MedicationsPage
          medicationDays={appData.medicationDays}
          onToggleDose={handleToggleDose}
          onAddDose={handleAddDose}
          onRequestCaregiverHelp={handleRequestCaregiverHelp}
          onRestoreExampleData={handleRestoreExampleData}
        />
      )}

      {activeRoute === 'consultas' && (
        <AppointmentsPage
          appointments={appData.appointments}
          onToggleReminder={handleToggleAppointmentReminder}
          onAddAppointment={handleAddAppointment}
          onRestoreExampleData={handleRestoreExampleData}
        />
      )}

      {activeRoute === 'lugares' && (
        <PlacesPage
          places={appData.places}
          onToggleFavorite={handleToggleFavoritePlace}
        />
      )}

      {activeRoute === 'dicas' && (
        <TipsPage
          tips={appData.tips}
          initialIndex={selectedTipIndex}
          onBack={() => handleNavigate('inicio')}
          onMarkTipRead={handleMarkTipRead}
        />
      )}

      {activeRoute !== 'dicas' && (
        <BottomNav activeRoute={activeRoute} onNavigate={handleNavigate} />
      )}

      <ConfirmDeleteModal
        open={deleteModalOpen}
        onCancel={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteAll}
      />
    </div>
  );
}
