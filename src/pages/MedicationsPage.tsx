import React, { useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Droplets,
  Headset,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Sunrise,
  Volume2,
  X,
} from 'lucide-react';
import type { DayPeriod, MedicationDay, MedicationDose, PillVisualShape } from '../types/health';
import { PillVisual } from '../components/PillVisual';

interface MedicationsPageProps {
  medicationDays: MedicationDay[];
  onToggleDose: (dayId: string, doseId: string) => void;
  onAddDose: (dayId: string, dose: Omit<MedicationDose, 'id' | 'taken'>) => void;
  onRequestCaregiverHelp: () => void;
  onRestoreExampleData: () => void;
}

export const MedicationsPage: React.FC<MedicationsPageProps> = ({
  medicationDays,
  onToggleDose,
  onAddDose,
  onRequestCaregiverHelp,
  onRestoreExampleData,
}) => {
  const defaultDayId =
    medicationDays.find((d) => d.isToday)?.id ?? medicationDays[0]?.id ?? '';
  const [selectedDayId, setSelectedDayId] = useState<string>(defaultDayId);
  const [medToastMessage, setMedToastMessage] = useState<string | null>(null);
  const [caregiverToastVisible, setCaregiverToastVisible] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newTime, setNewTime] = useState('10:00');
  const [newPeriod, setNewPeriod] = useState<DayPeriod>('Manhã');
  const [newDescription, setNewDescription] = useState('1 comprimido branco');
  const [newInstruction, setNewInstruction] = useState('Tomar com água');
  const [newShape, setNewShape] = useState<PillVisualShape>('oval-branco');

  const activeDay =
    medicationDays.find((d) => d.id === selectedDayId) ??
    medicationDays.find((d) => d.isToday) ??
    medicationDays[0];

  const handleConfirm = (dayId: string, dose: MedicationDose) => {
    onToggleDose(dayId, dose.id);
    if (!dose.taken) {
      setMedToastMessage(`Sinal visual confirmado para ${dose.name} (${dose.time}).`);
      window.scrollTo(0, 0);
    } else {
      setMedToastMessage(null);
    }
  };

  const handleCaregiver = () => {
    onRequestCaregiverHelp();
    setCaregiverToastVisible(true);
    window.scrollTo(0, 0);
  };

  const handleSubmitNewDose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDay || !newName.trim()) return;

    onAddDose(activeDay.id, {
      name: newName.trim(),
      time: newTime || '10:00',
      period: newPeriod,
      periodLabel: newPeriod,
      description: newDescription.trim() || '1 comprimido',
      instruction: newInstruction.trim() || 'Tomar com água',
      pillShape: newShape,
    });

    setNewName('');
    setShowAddForm(false);
    setMedToastMessage('Novo horário de remédio salvo neste aparelho.');
  };

  const renderPeriodIcon = (period: DayPeriod) => {
    if (period === 'Manhã') {
      return <Sunrise className="w-6 h-6 text-[#0F172A] shrink-0" aria-hidden={true} />;
    }
    if (period === 'À tarde') {
      return <Sun className="w-6 h-6 text-[#0F172A] shrink-0" aria-hidden={true} />;
    }
    return <Moon className="w-6 h-6 text-[#0F172A] shrink-0" aria-hidden={true} />;
  };

  return (
    <div className="flex flex-col flex-1">
      <header className="bg-[#1E293B] text-white px-5 py-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-2 text-left">
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-[16px] leading-[22px] text-[#FACC15]">
              Saúde Mais 60
            </span>
            {activeDay && (
              <span className="font-mono text-[16px] leading-[22px] text-white tabular-nums">
                {activeDay.shortLabel}
              </span>
            )}
          </div>
          <h1 className="font-display text-[30px] md:text-[36px] leading-[38px] md:leading-[44px] font-bold text-white">
            Lembrete de Remédios
          </h1>
          <p className="text-[18px] leading-[27px] text-white">
            Seus horários organizados por dia.
          </p>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-6 pb-28 flex flex-col gap-6">
        {/* Confirmation Banner */}
        {medToastMessage && (
          <div
            role="status"
            className="bg-[#D1FAE5] text-[#003827] border-2 border-[#00513A] rounded-2xl p-4 flex items-start gap-3 text-left"
          >
            <Volume2 className="w-6 h-6 text-[#00513A] shrink-0 mt-0.5" aria-hidden={true} />
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-[18px] leading-[24px]">Medicamento confirmado!</p>
              <p className="text-[18px] leading-[27px]">{medToastMessage}</p>
            </div>
          </div>
        )}

        {/* Caregiver Banner */}
        {caregiverToastVisible && (
          <div
            role="status"
            className="bg-[#FEF08A] text-[#0F172A] border-2 border-[#0F172A] rounded-2xl p-4 flex items-start gap-3 text-left"
          >
            <Headset className="w-6 h-6 text-[#0F172A] shrink-0 mt-0.5" aria-hidden={true} />
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-[18px] leading-[24px]">Pedido enviado para Ana</p>
              <p className="text-[18px] leading-[27px]">
                Sua cuidadora recebeu o registro de solicitação de apoio neste aparelho.
              </p>
            </div>
          </div>
        )}

        {/* 3-Day Selector */}
        {medicationDays.length > 0 && (
          <section aria-label="Escolher dia dos remédios" className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {medicationDays.map((day) => {
                  const isSelected = activeDay?.id === day.id;
                  const confirmedCount = day.doses.filter((d) => d.taken).length;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => setSelectedDayId(day.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-2 min-h-[56px] px-4 py-2 rounded-xl border-2 font-semibold text-[16px] tabular-nums whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-[#0F172A] border-[#475569] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <span>{day.shortLabel}</span>
                      <span
                        className={
                          isSelected ? 'text-[#FACC15]' : 'text-[#00513A]'
                        }
                      >
                        ({confirmedCount}/{day.doses.length})
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-2 rounded-xl bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] whitespace-nowrap cursor-pointer hover:bg-[#FEF08A]"
              >
                {showAddForm ? (
                  <>
                    <X className="w-5 h-5 shrink-0" aria-hidden={true} />
                    <span>Fechar Formulário</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 shrink-0" aria-hidden={true} />
                    <span>Novo Remédio</span>
                  </>
                )}
              </button>
            </div>

            {activeDay && (
              <h2 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A] text-left">
                {activeDay.fullLabel}
              </h2>
            )}
          </section>
        )}

        {/* Add Medication Form */}
        {showAddForm && activeDay && (
          <form
            onSubmit={handleSubmitNewDose}
            className="bg-white border-2 border-[#0F172A] rounded-2xl p-6 flex flex-col gap-4 text-left"
          >
            <h3 className="font-headline text-[22px] leading-[28px] font-bold text-[#0F172A]">
              Adicionar remédio em {activeDay.shortLabel}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Nome do remédio</span>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Omeprazol 20mg"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Horário</span>
                <input
                  type="time"
                  required
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px] font-mono tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Período do dia</span>
                <select
                  value={newPeriod}
                  onChange={(e) => setNewPeriod(e.target.value as DayPeriod)}
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                >
                  <option value="Manhã">Manhã</option>
                  <option value="À tarde">À tarde</option>
                  <option value="À noite">À noite</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Cor do comprimido</span>
                <select
                  value={newShape}
                  onChange={(e) => setNewShape(e.target.value as PillVisualShape)}
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                >
                  <option value="oval-branco">Comprimido branco oval</option>
                  <option value="redondo-amarelo">Comprimido amarelo redondo</option>
                  <option value="capsula-verde">Cápsula verde</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Quantidade</span>
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Ex: 1 comprimido branco"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-[16px] text-[#0F172A]">Como tomar</span>
                <input
                  type="text"
                  value={newInstruction}
                  onChange={(e) => setNewInstruction(e.target.value)}
                  placeholder="Ex: Tomar com água após o café"
                  className="min-h-[56px] px-4 rounded-xl border-2 border-[#475569] bg-white text-[#0F172A] text-[18px]"
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto md:self-start inline-flex items-center justify-center gap-2 min-h-[56px] px-8 py-3 rounded-xl bg-[#00513A] text-white border-2 border-[#00513A] font-semibold text-[18px] cursor-pointer hover:bg-[#003827]"
            >
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden={true} />
              <span>Salvar Remédio</span>
            </button>
          </form>
        )}

        {/* Empty State */}
        {medicationDays.length === 0 ? (
          <div className="bg-white border-2 border-[#475569] rounded-2xl p-6 flex flex-col gap-4 text-left">
            <h2 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
              Nenhum remédio salvo no momento
            </h2>
            <p className="text-[18px] leading-[27px] text-[#334155]">
              Seus registros foram apagados. Você pode carregar novamente os 3 dias de exemplo para
              acompanhar seus horários.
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
          /* Chronological Pill Box List */
          <section
            aria-label="Lista de medicamentos do dia"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {activeDay?.doses.map((dose, index) => {
              const isHighlighted = index === 0 && !dose.taken;
              return (
                <article
                  key={dose.id}
                  className={`w-full bg-white rounded-2xl p-6 flex flex-col justify-between gap-4 text-left ${
                    isHighlighted
                      ? 'border-2 border-[#0F172A]'
                      : 'border-2 border-[#475569]'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <header className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        {renderPeriodIcon(dose.period)}
                        <span className="font-mono text-[24px] leading-[32px] font-bold text-[#0F172A] tabular-nums">
                          {dose.time}
                        </span>
                      </div>

                      {isHighlighted ? (
                        <span className="px-3 py-1 rounded-lg bg-[#FACC15] text-[#0F172A] font-semibold text-[16px]">
                          Próximo
                        </span>
                      ) : (
                        <span className="font-semibold text-[16px] text-[#334155]">
                          {dose.period}
                        </span>
                      )}
                    </header>

                    {/* Visual Pill Box Metaphor */}
                    <div className="bg-[#F1F5F9] border border-[#94A3B8] rounded-xl p-4 flex items-center gap-4">
                      <PillVisual shape={dose.pillShape} />
                      <div className="flex flex-col gap-1 text-left">
                        <h3 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
                          {dose.name}
                        </h3>
                        <p className="text-[18px] leading-[27px] text-[#334155]">
                          {dose.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-left">
                      <Droplets className="w-6 h-6 text-[#00513A] shrink-0" aria-hidden={true} />
                      <p className="text-[20px] leading-[30px] text-[#0F172A]">
                        {dose.instruction}
                      </p>
                    </div>
                  </div>

                  <footer className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => activeDay && handleConfirm(activeDay.id, dose)}
                      className={`w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl border-2 font-semibold text-[18px] leading-[24px] cursor-pointer ${
                        dose.taken
                          ? 'bg-[#D1FAE5] text-[#003827] border-[#00513A]'
                          : 'bg-[#00513A] text-white border-[#00513A] hover:bg-[#003827]'
                      }`}
                    >
                      <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden={true} />
                      <span>
                        {dose.taken
                          ? `Medicamento Tomado (${dose.takenAt ?? dose.time})`
                          : 'Confirmar Medicamento'}
                      </span>
                    </button>

                    {index === 0 && (
                      <div className="flex items-center gap-2 text-[#334155]">
                        <BellRing className="w-5 h-5 shrink-0" aria-hidden={true} />
                        <span className="font-semibold text-[16px]">
                          Com confirmação visual salva neste aparelho
                        </span>
                      </div>
                    )}
                  </footer>
                </article>
              );
            })}
          </section>
        )}

        {/* Secondary Action: Caregiver Help */}
        <section aria-label="Ajuda do cuidador" className="pt-2">
          <button
            type="button"
            onClick={handleCaregiver}
            className="w-full md:max-w-md inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] leading-[24px] cursor-pointer hover:bg-[#F1F5F9]"
          >
            <Headset className="w-6 h-6 shrink-0" aria-hidden={true} />
            <span>Solicitar Ajuda do Cuidador</span>
          </button>
        </section>
      </main>
    </div>
  );
};
