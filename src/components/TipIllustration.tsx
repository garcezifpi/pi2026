import React from 'react';

interface TipIllustrationProps {
  illustrationKey: 'hidratacao' | 'caminhada' | 'memoria';
  compact?: boolean;
}

export const TipIllustration: React.FC<TipIllustrationProps> = ({
  illustrationKey,
  compact = false,
}) => {
  const heightClass = compact ? 'h-24' : 'h-48';

  if (illustrationKey === 'hidratacao') {
    return (
      <div
        className={`w-full ${heightClass} rounded-lg border border-[#94A3B8] bg-[#E2E8F0] flex items-center justify-center overflow-hidden`}
        role="img"
        aria-label="Ilustração de um copo de água fresca sobre a mesa"
      >
        <svg viewBox="0 0 320 160" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="160" fill="#D1FAE5" />
          <rect x="0" y="118" width="320" height="42" fill="#F1F5F9" />
          <line x1="0" y1="118" x2="320" y2="118" stroke="#0F172A" strokeWidth="3" />
          <path
            d="M122 36 L198 36 L186 124 L134 124 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M128 66 L192 66 L184 120 L136 120 Z"
            fill="#00513A"
            opacity="0.22"
          />
          <path
            d="M128 66 Q160 72 192 66"
            fill="none"
            stroke="#00513A"
            strokeWidth="4"
          />
          <circle cx="235" cy="48" r="16" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          <path
            d="M235 39 C235 39 228 48 228 52 A7 7 0 0 0 242 52 C242 48 235 39 235 39 Z"
            fill="#0F172A"
          />
        </svg>
      </div>
    );
  }

  if (illustrationKey === 'caminhada') {
    return (
      <div
        className={`w-full ${heightClass} rounded-lg border border-[#94A3B8] bg-[#E2E8F0] flex items-center justify-center overflow-hidden`}
        role="img"
        aria-label="Ilustração de caminho plano e seguro com árvores na praça"
      >
        <svg viewBox="0 0 320 160" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="160" fill="#F1F5F9" />
          <circle cx="258" cy="36" r="18" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          <path d="M0 110 L320 110 L320 160 L0 160 Z" fill="#D1FAE5" />
          <path d="M100 110 L220 110 L265 160 L55 160 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <line x1="160" y1="118" x2="160" y2="128" stroke="#0F172A" strokeWidth="3" />
          <line x1="160" y1="138" x2="160" y2="150" stroke="#0F172A" strokeWidth="3" />
          <rect x="46" y="76" width="10" height="34" fill="#0F172A" />
          <circle cx="51" cy="64" r="22" fill="#00513A" stroke="#0F172A" strokeWidth="3" />
          <rect x="262" y="80" width="10" height="30" fill="#0F172A" />
          <circle cx="267" cy="68" r="19" fill="#00513A" stroke="#0F172A" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${heightClass} rounded-lg border border-[#94A3B8] bg-[#E2E8F0] flex items-center justify-center overflow-hidden`}
      role="img"
      aria-label="Ilustração de caderno de palavras cruzadas e xícara de chá"
    >
      <svg viewBox="0 0 320 160" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="160" fill="#FEF08A" />
        <rect x="0" y="122" width="320" height="38" fill="#F1F5F9" />
        <line x1="0" y1="122" x2="320" y2="122" stroke="#0F172A" strokeWidth="3" />
        <rect
          x="64"
          y="28"
          width="116"
          height="94"
          rx="8"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="4"
        />
        <line x1="86" y1="48" x2="158" y2="48" stroke="#0F172A" strokeWidth="3" />
        <line x1="86" y1="68" x2="158" y2="68" stroke="#0F172A" strokeWidth="3" />
        <line x1="86" y1="88" x2="158" y2="88" stroke="#0F172A" strokeWidth="3" />
        <line x1="110" y1="48" x2="110" y2="104" stroke="#0F172A" strokeWidth="3" />
        <line x1="134" y1="48" x2="134" y2="104" stroke="#0F172A" strokeWidth="3" />
        <rect x="110" y="68" width="24" height="20" fill="#00513A" />
        <rect
          x="208"
          y="76"
          width="48"
          height="46"
          rx="10"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="4"
        />
        <path
          d="M256 86 C272 86 272 110 256 110"
          fill="none"
          stroke="#0F172A"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};
