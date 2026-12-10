import React from 'react';

interface LabMakerLogoProps {
  variant?: 'accent' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    gear: 'w-14 h-14',
    title: 'text-sm sm:text-base',
    subtitle: 'text-[7.5px] sm:text-[8px]',
    overlap: '-ml-8 translate-y-[3px]',
  },
  md: {
    gear: 'w-20 h-20',
    title: 'text-lg sm:text-xl',
    subtitle: 'text-[9.5px] sm:text-[10px]',
    overlap: '-ml-11 translate-y-1',
  },
  lg: {
    gear: 'w-24 h-24',
    title: 'text-2xl sm:text-3xl',
    subtitle: 'text-[11px] sm:text-xs',
    overlap: '-ml-14 translate-y-1.5',
  },
};

export const LabMakerLogo: React.FC<LabMakerLogoProps> = ({
  variant = 'accent',
  size = 'sm',
  className = '',
}) => {
  const colorClass = variant === 'accent' ? 'text-accent' : 'text-brand';
  const s = SIZE_MAP[size];

  // 5 dentes distribuídos fielmente no arco "C" da logo oficial (em graus SVG)
  const toothAngles = [-64, -109, -154, 161, 116];

  return (
    <div
      className={`lbmk-logo-group inline-flex items-center select-none ${colorClass} ${className}`}
      aria-label="LabMaker — Imaginar e Construir"
    >
      {/* Engrenagem em arco "C" vetorial leve com animação breve no hover */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${s.gear} shrink-0 overflow-visible`}
        aria-hidden="true"
      >
        <g className="lbmk-gear-rotor">
          {/* Arco principal em "C" (de -36° até 88° no sentido anti-horário pela esquerda) */}
          <path
            d="M 79.1 28.8 A 36 36 0 1 0 51.3 86.0"
            stroke="currentColor"
            strokeWidth="12.5"
            strokeLinecap="butt"
          />

          {/* 5 dentes externos da engrenagem com cantos suavemente arredondados */}
          {toothAngles.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <rect
                x="84"
                y="41.5"
                width="13.5"
                height="17"
                rx="3"
                fill="currentColor"
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Tipografia oficial centralizada dentro da abertura da engrenagem */}
      <div className={`flex flex-col items-center leading-none ${s.overlap} relative z-10`}>
        <span
          className={`font-display font-bold uppercase tracking-[0.06em] ${s.title}`}
        >
          LABMAKER
        </span>
        <span
          className={`font-body font-medium uppercase tracking-[0.14em] mt-1 opacity-95 ${s.subtitle}`}
        >
          IMAGINAR E CONSTRUIR
        </span>
      </div>
    </div>
  );
};
