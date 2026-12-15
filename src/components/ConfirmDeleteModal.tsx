import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmDeleteModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  open,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/75 flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="w-full max-w-lg bg-white border-2 border-[#0F172A] rounded-2xl p-6 flex flex-col gap-5 text-left">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#FEE2E2] border-2 border-[#991B1B] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-[#991B1B]" aria-hidden={true} />
            </div>
            <h2
              id="delete-modal-title"
              className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]"
            >
              Apagar seus dados?
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Fechar aviso"
            className="min-w-[56px] min-h-[56px] rounded-xl border-2 border-[#0F172A] bg-white text-[#0F172A] flex items-center justify-center cursor-pointer hover:bg-[#F1F5F9]"
          >
            <X className="w-6 h-6" aria-hidden={true} />
          </button>
        </div>

        <p className="text-[18px] leading-[27px] text-[#0F172A]">
          Isso vai apagar todos os seus registros de remédios, consultas e preferências salvos
          neste navegador.
        </p>

        <div className="bg-[#F1F5F9] border border-[#94A3B8] rounded-xl p-4">
          <p className="text-[16px] leading-[24px] text-[#334155]">
            Seus registros ficam somente neste aparelho e nunca são enviados para a internet.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-semibold text-[18px] cursor-pointer hover:bg-[#F1F5F9]"
          >
            <span>Cancelar</span>
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-[#991B1B] text-white border-2 border-[#991B1B] font-semibold text-[18px] cursor-pointer hover:bg-[#7F1D1D]"
          >
            <Trash2 className="w-5 h-5 shrink-0" aria-hidden={true} />
            <span>Sim, apagar tudo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
