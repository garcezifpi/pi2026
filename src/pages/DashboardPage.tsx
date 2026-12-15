import React, { useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mic,
  Pill,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { AppDataState, AppRoute } from '../types/health';
import { TipIllustration } from '../components/TipIllustration';
import { speakPortuguese, stopSpeaking } from '../utils/speech';

interface DashboardPageProps {
  data: AppDataState;
  dataClearedNotice: boolean;
  onNavigate: (route: AppRoute, tipIndex?: number) => void;
  onConfirmDose: (dayId: string, doseId: string) => void;
  onRequestDeleteAll: () => void;
  onRestoreExampleData: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  data,
  dataClearedNotice,
  onNavigate,
  onConfirmDose,
  onRequestDeleteAll,
  onRestoreExampleData,
}) => {
  const [voiceActive, setVoiceActive] = useState(false);

  const todayDay =
    data.medicationDays.find((d) => d.isToday) ?? data.medicationDays[data.medicationDays.length - 1];
  const nextPendingDose = todayDay?.doses.find((dose) => !dose.taken);
  const displayDose = nextPendingDose ?? todayDay?.doses[0];
  const nextAppointment = data.appointments[0];

  const totalDosesSaved = data.medicationDays.reduce((acc, day) => acc + day.doses.length, 0);
  const hasAnyRecords = data.medicationDays.length > 0 || data.appointments.length > 0;

  const handleToggleVoice = () => {
    if (voiceActive) {
      stopSpeaking();
      setVoiceActive(false);
      return;
    }

    setVoiceActive(true);
    const medSummary = displayDose
      ? displayDose.taken
        ? `Seu remédio ${displayDose.name} já foi confirmado.`
        : `Seu próximo remédio é ${displayDose.name} às ${displayDose.time}.`
      : 'Você não tem remédios cadastrados no momento.';
    const aptSummary = nextAppointment
      ? `Sua próxima consulta é com ${nextAppointment.doctorOrPlace}, ${nextAppointment.specialty}, ${nextAppointment.dayHeading} às ${nextAppointment.time}.`
      : '';

    speakPortuguese(
      `Olá, ${data.userName}. ${medSummary} ${aptSummary}`,
      () => setVoiceActive(false)
    );
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Top Slate Header */}
      <header className="bg-[#1E293B] text-white px-5 py-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-4 text-left">
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-[16px] leading-[22px] text-[#FACC15]">
              Saúde Mais 60
            </span>
            <h1 className="font-display text-[30px] md:text-[36px] leading-[38px] md:leading-[44px] font-bold text-white">
              Olá, {data.userName}
            </h1>
            <p className="text-[18px] leading-[27px] text-white">
              Segunda-feira, 14 de dezembro
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleVoice}
            aria-pressed={voiceActive}
            className="w-full md:max-w-md inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-[#FACC15] text-[#0F172A] border-2 border-[#FACC15] font-semibold text-[18px] leading-[24px] cursor-pointer hover:bg-[#FEF08A]"
          >
            <Mic className="w-6 h-6 shrink-0" aria-hidden={true} />
            <span>{voiceActive ? 'Parar Ajuda por Voz' : 'Ajuda por Voz'}</span>
          </button>

          {voiceActive && (
            <div
              role="status"
              className="bg-white text-[#0F172A] border-2 border-[#FACC15] rounded-xl p-4 text-left"
            >
              <p className="font-semibold text-[18px] leading-[24px] text-[#0F172A]">
                Ouvindo você agora...
              </p>
              <p className="text-[18px] leading-[27px] text-[#334155] mt-1">
                Diga: &quot;Qual é o meu próximo remédio?&quot; ou &quot;Ler dicas do dia&quot;.
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-6 pb-28 flex flex-col gap-6">
        {dataClearedNotice && (
          <div
            role="status"
            className="bg-[#FEF08A] text-[#0F172A] border-2 border-[#0F172A] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
          >
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-[18px] leading-[24px]">
                Todos os seus dados foram apagados deste navegador.
              </p>
              <p className="text-[16px] leading-[24px] text-[#334155]">
                Você pode adicionar novos registros ou restaurar os 3 dias de exemplo quando quiser.
              </p>
            </div>
            <button
              type="button"
              onClick={onRestoreExampleData}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-3 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[16px] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F1F5F9]"
            >
              <RotateCcw className="w-5 h-5 shrink-0" aria-hidden={true} />
              <span>Carregar 3 dias de exemplo</span>
            </button>
          </div>
        )}

        {/* Dicas do Dia */}
        <section aria-labelledby="dicas-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="dicas-heading"
              className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]"
            >
              Dicas do Dia
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('dicas', 0)}
              className="inline-flex items-center gap-1 min-h-[56px] px-4 rounded-xl border-2 border-[#0F172A] bg-white text-[#0F172A] font-semibold text-[16px] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F1F5F9]"
            >
              <span>Ver todas</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden={true} />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {data.tips.slice(0, 2).map((tip, index) => (
              <button
                key={tip.id}
                type="button"
                onClick={() => onNavigate('dicas', index)}
                className="rounded-2xl overflow-hidden border-2 border-[#0F172A] bg-[#1E293B] flex flex-col justify-between text-left cursor-pointer hover:bg-[#0F172A]"
              >
                <div className="w-full p-2 pb-0 bg-white">
                  <TipIllustration illustrationKey={tip.illustrationKey} compact={true} />
                </div>
                <div className="bg-[#0F172A] p-3 flex flex-col gap-1 w-full">
                  <span className="font-semibold text-[16px] leading-[22px] text-[#FACC15]">
                    {tip.category}
                  </span>
                  <p className="font-semibold text-[16px] leading-[22px] text-white">
                    {tip.shortTitle}
                  </p>
                </div>
              </button>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('dicas', 2)}
              className="hidden lg:flex rounded-2xl overflow-hidden border-2 border-[#0F172A] bg-[#1E293B] flex-col justify-between text-left cursor-pointer hover:bg-[#0F172A]"
            >
              <div className="w-full p-2 pb-0 bg-white">
                <TipIllustration illustrationKey="memoria" compact={true} />
              </div>
              <div className="bg-[#0F172A] p-3 flex flex-col gap-1 w-full">
                <span className="font-semibold text-[16px] leading-[22px] text-[#FACC15]">
                  {data.tips[2]?.category ?? 'Mente Ativa'}
                </span>
                <p className="font-semibold text-[16px] leading-[22px] text-white">
                  {data.tips[2]?.shortTitle ?? 'Exercite a memória'}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Primary Action Cards */}
        <section aria-label="Ações principais" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Lembrete de Remédios */}
          <article className="w-full bg-white border-2 border-[#0F172A] rounded-2xl p-6 flex flex-col justify-between gap-4 text-left">
            <div className="flex flex-col gap-3">
              <header className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-[16px] leading-[22px] text-[#00513A]">
                    Lembrete de Remédios
                  </span>
                  <h3 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
                    {displayDose
                      ? `${displayDose.name} - ${displayDose.time}`
                      : 'Nenhum remédio cadastrado'}
                  </h3>
                </div>
                <Pill className="w-7 h-7 text-[#0F172A] shrink-0" aria-hidden={true} />
              </header>

              {displayDose ? (
                <p className="text-[18px] leading-[27px] text-[#334155]">
                  {displayDose.description} · {displayDose.instruction}
                </p>
              ) : (
                <p className="text-[18px] leading-[27px] text-[#334155]">
                  Adicione um horário de remédio ou restaure os 3 dias de exemplo.
                </p>
              )}
            </div>

            <footer className="flex flex-col gap-3">
              {displayDose && todayDay && (
                <button
                  type="button"
                  onClick={() => onConfirmDose(todayDay.id, displayDose.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl border-2 font-semibold text-[18px] leading-[24px] cursor-pointer ${
                    displayDose.taken
                      ? 'bg-[#D1FAE5] text-[#003827] border-[#00513A]'
                      : 'bg-[#00513A] text-white border-[#00513A] hover:bg-[#003827]'
                  }`}
                >
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden={true} />
                  <span>
                    {displayDose.taken
                      ? `Tomado às ${displayDose.takenAt ?? displayDose.time} (Confirmado)`
                      : 'Confirmar Tomado'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('remedios')}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] leading-[24px] cursor-pointer hover:bg-[#F1F5F9]"
              >
                <Clock className="w-6 h-6 shrink-0" aria-hidden={true} />
                <span>Ver Todos os Remédios</span>
              </button>
            </footer>
          </article>

          {/* Card 2: Próxima Consulta */}
          <article className="w-full bg-white border-2 border-[#475569] rounded-2xl p-6 flex flex-col justify-between gap-4 text-left">
            <div className="flex flex-col gap-3">
              <header className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-[16px] leading-[22px] text-[#334155]">
                    Próxima Consulta
                  </span>
                  <h3 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
                    {nextAppointment
                      ? `${nextAppointment.doctorOrPlace} - ${nextAppointment.specialty}`
                      : 'Nenhuma consulta agendada'}
                  </h3>
                </div>
                <Calendar className="w-7 h-7 text-[#0F172A] shrink-0" aria-hidden={true} />
              </header>

              {nextAppointment ? (
                <div className="flex flex-col gap-1">
                  <p className="text-[20px] leading-[30px] text-[#0F172A] tabular-nums">
                    {nextAppointment.dayHeading} às {nextAppointment.time}
                  </p>
                  <p className="text-[18px] leading-[27px] text-[#334155]">
                    {nextAppointment.accessibilityNote}
                  </p>
                </div>
              ) : (
                <p className="text-[18px] leading-[27px] text-[#334155]">
                  Abra a agenda para cadastrar novas consultas médicas.
                </p>
              )}
            </div>

            <footer>
              <button
                type="button"
                onClick={() => onNavigate('consultas')}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-[#0F172A] text-white border-2 border-[#0F172A] font-semibold text-[18px] leading-[24px] cursor-pointer hover:bg-[#1E293B]"
              >
                <Calendar className="w-6 h-6 shrink-0" aria-hidden={true} />
                <span>Abrir Agenda de Consultas</span>
              </button>
            </footer>
          </article>

          {/* Card 3: Lugares Acessíveis */}
          <button
            type="button"
            onClick={() => onNavigate('lugares')}
            className="w-full bg-white border-2 border-[#0F172A] rounded-2xl p-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F1F5F9]"
          >
            <div className="flex items-start gap-4">
              <Accessibility className="w-8 h-8 text-[#00513A] shrink-0 mt-1" aria-hidden={true} />
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-[22px] leading-[28px] font-bold text-[#0F172A]">
                  Lugares Acessíveis
                </h3>
                <p className="text-[18px] leading-[27px] text-[#334155]">
                  Praças, farmácias e postos próximos de você
                </p>
              </div>
            </div>
            <ChevronRight className="w-7 h-7 text-[#0F172A] shrink-0" aria-hidden={true} />
          </button>

          {/* Card 4: Privacidade Local e Botão "Apagar meus dados" */}
          <article className="w-full bg-[#F1F5F9] border-2 border-[#475569] rounded-2xl p-6 flex flex-col justify-between gap-4 text-left">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-[22px] leading-[28px] font-bold text-[#0F172A]">
                Seus Dados neste Aparelho
              </h3>
              <p className="text-[18px] leading-[27px] text-[#334155] tabular-nums">
                {hasAnyRecords
                  ? `${data.medicationDays.length} dias de remédios (${totalDosesSaved} horários) e ${data.appointments.length} consultas salvos no navegador.`
                  : 'Nenhum registro salvo no momento.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {!hasAnyRecords && (
                <button
                  type="button"
                  onClick={onRestoreExampleData}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-3 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] cursor-pointer hover:bg-[#E2E8F0]"
                >
                  <RotateCcw className="w-5 h-5 shrink-0" aria-hidden={true} />
                  <span>Restaurar Exemplo</span>
                </button>
              )}

              <button
                type="button"
                onClick={onRequestDeleteAll}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[56px] px-5 py-3 rounded-xl bg-[#FEE2E2] text-[#7F1D1D] border-2 border-[#991B1B] font-semibold text-[18px] cursor-pointer hover:bg-[#991B1B] hover:text-white"
              >
                <Trash2 className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span>Apagar meus dados</span>
              </button>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
};
