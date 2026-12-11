import React, { useEffect, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface HeaderMedia {
  imageUrl: string;
  alt: string;
  code?: string;
}

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  badge?: string;
  statusBadge?: React.ReactNode;
  headerMedia?: HeaderMedia;
  headerIcon?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  badge,
  statusBadge,
  headerMedia,
  headerIcon,
  footer,
  children,
}) => {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-arcade-bg/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-light rounded-2xl border border-surface-ink/15 shadow-neo-lg max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Cabeçalho com imagem (equipamentos) ou faixa institucional (serviços) */}
            {headerMedia ? (
              <div className="relative h-48 sm:h-56 bg-brand-dark shrink-0 overflow-hidden border-b-2 border-accent">
                <img
                  src={headerMedia.imageUrl}
                  alt={headerMedia.alt}
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/75 to-brand-dark/35" />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela de informações"
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl bg-brand-dark/80 hover:bg-accent text-white hover:text-surface-ink border border-white/25 flex items-center justify-center transition-colors focus-visible:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 pr-12">
                    {headerMedia.code && (
                      <span className="px-2.5 py-1 rounded-lg bg-brand-dark/85 border border-white/25 text-brand-light font-mono text-xs font-semibold">
                        {headerMedia.code}
                      </span>
                    )}
                    {badge && (
                      <span className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/20 text-white font-body font-semibold text-xs">
                        {badge}
                      </span>
                    )}
                    {statusBadge}
                  </div>

                  <div>
                    <h2
                      id={titleId}
                      className="font-display font-bold text-xl sm:text-2xl text-white uppercase tracking-tight"
                    >
                      {title}
                    </h2>
                    {subtitle && (
                      <p className="text-xs sm:text-sm text-brand-light mt-1 leading-relaxed max-w-2xl">
                        {subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-brand px-6 py-5 border-b-2 border-accent shrink-0 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  {headerIcon && (
                    <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 text-accent flex items-center justify-center shrink-0 mt-0.5">
                      {headerIcon}
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-lime font-body font-bold text-[11px] uppercase tracking-wider">
                          {badge}
                        </span>
                      )}
                      {statusBadge}
                    </div>
                    <h2
                      id={titleId}
                      className="font-display font-bold text-xl sm:text-2xl text-white uppercase tracking-tight mt-1.5"
                    >
                      {title}
                    </h2>
                    {subtitle && (
                      <p className="text-xs sm:text-sm text-brand-light mt-1 leading-relaxed">
                        {subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela de informações"
                  className="w-9 h-9 rounded-xl bg-brand-dark/70 hover:bg-accent text-white hover:text-surface-ink border border-white/20 flex items-center justify-center shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Corpo rolável */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1">{children}</div>

            {/* Rodapé opcional */}
            {footer && (
              <div className="border-t border-surface-ink/10 bg-surface-warm/60 px-6 py-4 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
