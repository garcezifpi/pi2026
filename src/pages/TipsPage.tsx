import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Lightbulb, Volume2 } from 'lucide-react';
import type { HealthTip } from '../types/health';
import { TipIllustration } from '../components/TipIllustration';
import { speakPortuguese, stopSpeaking } from '../utils/speech';

interface TipsPageProps {
  tips: HealthTip[];
  initialIndex: number;
  onBack: () => void;
  onMarkTipRead: (tipId: string) => void;
}

export const TipsPage: React.FC<TipsPageProps> = ({
  tips,
  initialIndex,
  onBack,
  onMarkTipRead,
}) => {
  const safeInitial =
    initialIndex >= 0 && initialIndex < tips.length ? initialIndex : 0;
  const [currentIndex, setCurrentIndex] = useState(safeInitial);
  const [isReading, setIsReading] = useState(false);

  const activeTip = tips[currentIndex];

  useEffect(() => {
    if (activeTip && !activeTip.read) {
      onMarkTipRead(activeTip.id);
    }
  }, [activeTip, onMarkTipRead]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  if (!activeTip) {
    return null;
  }

  const handleChangeStory = (delta: number) => {
    const next = currentIndex + delta;
    if (next < 0 || next >= tips.length) return;
    stopSpeaking();
    setIsReading(false);
    setCurrentIndex(next);
  };

  const handleToggleReadAloud = () => {
    if (isReading) {
      stopSpeaking();
      setIsReading(false);
      return;
    }

    setIsReading(true);
    speakPortuguese(
      `${activeTip.category}. ${activeTip.title}. ${activeTip.body} ${activeTip.practicalTip}`,
      () => setIsReading(false)
    );
  };

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-[#F8FAFC]">
      {/* Contextual Top Bar */}
      <header className="bg-[#1E293B] text-white px-5 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBack();
            }}
            className="inline-flex items-center gap-2 min-h-[56px] px-4 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] cursor-pointer hover:bg-[#F1F5F9]"
          >
            <ArrowLeft className="w-6 h-6 shrink-0" aria-hidden={true} />
            <span>Voltar</span>
          </button>

          <span className="font-mono text-[20px] leading-[28px] font-semibold text-[#FACC15] tabular-nums">
            Dica {currentIndex + 1} de {tips.length}
          </span>
        </div>
      </header>

      {/* Full-Screen Health Tip Card */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-5 py-6 flex flex-col justify-between gap-6">
        <article className="flex-1 bg-white border-2 border-[#0F172A] rounded-2xl p-6 flex flex-col gap-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-semibold text-[18px] leading-[24px] text-[#00513A]">
              {activeTip.category}
            </span>

            <button
              type="button"
              onClick={handleToggleReadAloud}
              aria-pressed={isReading}
              className={`inline-flex items-center gap-2 min-h-[56px] px-5 rounded-xl border-2 font-semibold text-[16px] cursor-pointer ${
                isReading
                  ? 'bg-[#00513A] text-white border-[#00513A]'
                  : 'bg-[#FACC15] text-[#0F172A] border-[#0F172A] hover:bg-[#FEF08A]'
              }`}
            >
              <Volume2 className="w-6 h-6 shrink-0" aria-hidden={true} />
              <span>{isReading ? 'Lendo texto...' : 'Ouvir Texto'}</span>
            </button>
          </div>

          <TipIllustration illustrationKey={activeTip.illustrationKey} />

          <h1 className="font-display text-[30px] leading-[38px] font-bold text-[#0F172A] text-left">
            {activeTip.title}
          </h1>

          <p className="text-[20px] leading-[30px] text-[#0F172A] max-w-prose text-left">
            {activeTip.body}
          </p>

          <div className="bg-[#F1F5F9] border border-[#94A3B8] rounded-xl p-4 flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-[#00513A] shrink-0" aria-hidden={true} />
            <p className="text-[18px] leading-[27px] text-[#0F172A] text-left">
              {activeTip.practicalTip}
            </p>
          </div>
        </article>

        {/* Bottom Explicit Navigation */}
        <nav aria-label="Navegação entre dicas" className="grid grid-cols-2 gap-4">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => handleChangeStory(-1)}
            className={`inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#0F172A] font-semibold text-[18px] ${
              currentIndex === 0
                ? 'bg-white text-[#0F172A] opacity-50 cursor-not-allowed'
                : 'bg-white text-[#0F172A] cursor-pointer hover:bg-[#F1F5F9]'
            }`}
          >
            <ArrowLeft className="w-6 h-6 shrink-0" aria-hidden={true} />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            disabled={currentIndex === tips.length - 1}
            onClick={() => handleChangeStory(1)}
            className={`inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-[#0F172A] font-semibold text-[18px] ${
              currentIndex === tips.length - 1
                ? 'bg-[#0F172A] text-white opacity-50 cursor-not-allowed'
                : 'bg-[#0F172A] text-white cursor-pointer hover:bg-[#1E293B]'
            }`}
          >
            <span>Próximo</span>
            <ArrowRight className="w-6 h-6 shrink-0" aria-hidden={true} />
          </button>
        </nav>
      </main>
    </div>
  );
};
