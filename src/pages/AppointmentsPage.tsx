import React, { useState } from 'react';
import {
  Accessibility,
  Bell,
  CarFront,
  CheckCircle2,
  Map,
  MapPin,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import type { Appointment } from '../types/health';

interface AppointmentsPageProps {
  appointments: Appointment[];
  onToggleReminder: (appointmentId: string) => void;
  onAddAppointment: (appointment: Omit<Appointment, 'id' | 'reminderEnabled'>) => void;
  onRestoreExampleData: () => void;
}

export const AppointmentsPage: React.FC<AppointmentsPageProps> = ({
  appointments,
  onToggleReminder,
  onAddAppointment,
  onRestoreExampleData,
}) => {
  const [expandedMaps, setExpandedMaps] = useState<Record<string, boolean>>({});
  const [showAddForm, setShowAddForm] = useState(false);

  const [dayHeading, setDayHeading] = useState('Quarta, 23 de dezembro');
  const [time, setTime] = useState('10:00');
  const [specialty, setSpecialty] = useState('');
  const [doctorOrPlace, setDoctorOrPlace] = useState('');
  const [address, setAddress] = useState('');
  const [accessibilityNote, setAccessibilityNote] = useState('Local com rampa e elevador');
  const [referenceNote, setReferenceNote] = useState('');

  const toggleMapNote = (id: string) => {
    setExpandedMaps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!specialty.trim() || !doctorOrPlace.trim()) return;

    onAddAppointment({
      dayHeading: dayHeading.trim() || 'Próxima semana',
      dateISO: '2026-12-23',
      time: time || '10:00',
      specialty: specialty.trim(),
      doctorOrPlace: doctorOrPlace.trim(),
      address: address.trim() || 'Endereço a confirmar',
      accessibilityNote: accessibilityNote.trim() || 'Local acessível',
      accessibilityIcon: 'accessible',
      referenceNote:
        referenceNote.trim() || 'Chegar com 15 minutos de antecedência.',
    });

    setSpecialty('');
    setDoctorOrPlace('');
    setAddress('');
    setReferenceNote('');
    setShowAddForm(false);
  };

  return (
    <div className="flex flex-col flex-1">
      <header className="bg-[#1E293B] text-white px-5 py-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-2 text-left">
          <span className="font-semibold text-[16px] leading-[22px] text-[#FACC15]">
            Saúde Mais 60
          </span>
          <h1 className="font-display text-[30px] md:text-[36px] leading-[38px] md:leading-[44px] font-bold text-white">
            Agenda de Consultas
          </h1>
          <p className="text-[18px] leading-[27px] text-white">
            Lista por dia em ordem das próximas consultas.
          </p>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-6 pb-28 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[18px] leading-[27px] text-[#334155] tabular-nums">
            {appointments.length}{' '}
            {appointments.length === 1 ? 'consulta agendada' : 'consultas agendadas'}
          </p>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-2 rounded-xl bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] cursor-pointer hover:bg-[#FEF08A]"
          >
            {showAddForm ? (
              <>
                <X className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span>Fechar Formulário</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span>Nova Consulta</span>
              </>
            )}
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white border-2 border-[#0F172A] rounded-2xl p-6 flex flex-col gap-4 text-left"
          >
            <h2 className="font-headline text-[22px] leading-[28px] font-bold text-[#0F172A]">
              Cadastrar nova consulta
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Data por extenso</span>
                <input
                  type="text"
                  required
                  value={dayHeading}
                  onChange={(e) => setDayHeading(e.target.value)}
                  placeholder="Ex: Quarta, 23 de dezembro"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Horário</span>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px] font-mono tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Especialidade ou exame</span>
                <input
                  type="text"
                  required
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder="Ex: Geriatria"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Médico ou local</span>
                <input
                  type="text"
                  required
                  value={doctorOrPlace}
                  onChange={(e) => setDoctorOrPlace(e.target.value)}
                  placeholder="Ex: Dra. Beatriz Lima"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Endereço</span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex: Rua das Palmeiras, 210"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Acessibilidade</span>
                <input
                  type="text"
                  value={accessibilityNote}
                  onChange={(e) => setAccessibilityNote(e.target.value)}
                  placeholder="Ex: Local com rampa e elevador"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-semibold text-[16px] text-[#0F172A]">Ponto de referência</span>
              <input
                type="text"
                value={referenceNote}
                onChange={(e) => setReferenceNote(e.target.value)}
                placeholder="Ex: Em frente à praça, entrada sem degraus"
                className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
              />
            </label>

            <button
              type="submit"
              className="w-full md:w-auto md:self-start inline-flex items-center justify-center gap-2 min-h-[56px] px-8 py-3 rounded-xl bg-[#00513A] text-white border-2 border-[#00513A] font-semibold text-[18px] cursor-pointer hover:bg-[#003827]"
            >
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden={true} />
              <span>Salvar Consulta</span>
            </button>
          </form>
        )}

        {appointments.length === 0 ? (
          <div className="bg-white border-2 border-[#475569] rounded-2xl p-6 flex flex-col gap-4 text-left">
            <h2 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
              Nenhuma consulta salva
            </h2>
            <p className="text-[18px] leading-[27px] text-[#334155]">
              Adicione uma consulta acima ou restaure os 3 dias de exemplo.
            </p>
            <div>
              <button
                type="button"
                onClick={onRestoreExampleData}
                className="inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-[#0F172A] text-white border-2 border-[#0F172A] font-semibold text-[18px] cursor-pointer hover:bg-[#1E293B]"
              >
                <RotateCcw className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span>Carregar 3 dias de exemplo</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {appointments.map((apt, idx) => {
              const isMapVisible = !!expandedMaps[apt.id];
              const isPrimaryCard = apt.isPrimaryHighlight || idx === 0;
              return (
                <section
                  key={apt.id}
                  aria-labelledby={`heading-${apt.id}`}
                  className="flex flex-col gap-3"
                >
                  <h2
                    id={`heading-${apt.id}`}
                    className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A] text-left"
                  >
                    {apt.dayHeading}
                  </h2>

                  <article
                    className={`w-full bg-white rounded-2xl p-6 flex flex-col justify-between gap-4 text-left flex-1 ${
                      isPrimaryCard
                        ? 'border-2 border-[#0F172A]'
                        : 'border-2 border-[#475569]'
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <header className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-1 text-left">
                          <span className="font-semibold text-[16px] leading-[22px] text-[#00513A]">
                            {apt.specialty}
                          </span>
                          <h3 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
                            {apt.doctorOrPlace}
                          </h3>
                        </div>
                        <span
                          className={`px-4 py-1 rounded-lg font-mono text-[22px] leading-[28px] font-bold tabular-nums shrink-0 ${
                            isPrimaryCard
                              ? 'bg-[#FACC15] text-[#0F172A]'
                              : 'bg-[#E2E8F0] text-[#0F172A]'
                          }`}
                        >
                          {apt.time}
                        </span>
                      </header>

                      <div className="flex flex-col gap-3 text-left">
                        <div className="flex items-start gap-2">
                          <MapPin
                            className="w-6 h-6 text-[#0F172A] shrink-0 mt-0.5"
                            aria-hidden={true}
                          />
                          <p className="text-[18px] leading-[27px] text-[#0F172A]">{apt.address}</p>
                        </div>

                        <div className="bg-[#D1FAE5] text-[#003827] border border-[#00513A] rounded-xl p-3 flex items-center gap-2">
                          {apt.accessibilityIcon === 'taxi' ? (
                            <CarFront className="w-6 h-6 shrink-0" aria-hidden={true} />
                          ) : (
                            <Accessibility className="w-6 h-6 shrink-0" aria-hidden={true} />
                          )}
                          <span className="font-semibold text-[16px] leading-[22px]">
                            {apt.accessibilityNote}
                          </span>
                        </div>
                      </div>
                    </div>

                    <footer className="flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => toggleMapNote(apt.id)}
                        aria-expanded={isMapVisible}
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-[#0F172A] text-white border-2 border-[#0F172A] font-semibold text-[18px] leading-[24px] cursor-pointer hover:bg-[#1E293B]"
                      >
                        <Map className="w-6 h-6 shrink-0" aria-hidden={true} />
                        <span>{isMapVisible ? 'Ocultar Referência' : 'Ver no Mapa'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleReminder(apt.id)}
                        aria-pressed={apt.reminderEnabled}
                        className={`w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl border-2 font-semibold text-[18px] leading-[24px] cursor-pointer ${
                          apt.reminderEnabled
                            ? 'bg-[#D1FAE5] text-[#003827] border-[#00513A]'
                            : 'bg-white text-[#0F172A] border-[#0F172A] hover:bg-[#F1F5F9]'
                        }`}
                      >
                        <Bell className="w-6 h-6 shrink-0" aria-hidden={true} />
                        <span>
                          {apt.reminderEnabled
                            ? 'Lembrete ativado (1 dia antes)'
                            : 'Lembrar um dia antes'}
                        </span>
                      </button>

                      {isMapVisible && (
                        <p className="text-[18px] leading-[27px] text-[#334155] bg-[#F1F5F9] p-3 rounded-xl border border-[#94A3B8] text-left">
                          {apt.referenceNote}
                        </p>
                      )}
                    </footer>
                  </article>
                </section>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
