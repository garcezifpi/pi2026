import React from 'react';
import type { PillVisualShape } from '../types/health';

interface PillVisualProps {
  shape: PillVisualShape;
}

export const PillVisual: React.FC<PillVisualProps> = ({ shape }) => {
  return (
    <div
      className="min-w-[56px] min-h-[56px] w-[56px] h-[56px] rounded-xl bg-white border-2 border-[#0F172A] flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      {shape === 'oval-branco' && (
        <span className="w-8 h-4 rounded-full bg-white border-2 border-[#0F172A] inline-block" />
      )}
      {shape === 'redondo-amarelo' && (
        <span className="w-6 h-6 rounded-full bg-[#FACC15] border-2 border-[#0F172A] inline-block" />
      )}
      {shape === 'capsula-verde' && (
        <span className="w-8 h-4 rounded-full bg-[#00513A] border-2 border-[#0F172A] inline-block" />
      )}
    </div>
  );
};
