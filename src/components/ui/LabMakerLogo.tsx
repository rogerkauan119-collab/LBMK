import React from 'react';

interface LabMakerLogoProps {
  variant?: 'accent' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    gear: 'w-11 h-11',
    title: 'text-[17px] sm:text-[19px]',
    subtitle: 'text-[8.5px] sm:text-[9.5px]',
    overlap: '-ml-5',
  },
  md: {
    gear: 'w-14 h-14',
    title: 'text-xl sm:text-2xl',
    subtitle: 'text-[10px] sm:text-[11px]',
    overlap: '-ml-6',
  },
  lg: {
    gear: 'w-20 h-20',
    title: 'text-3xl sm:text-4xl',
    subtitle: 'text-xs sm:text-sm',
    overlap: '-ml-9',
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

      {/* Tipografia oficial encaixada na abertura direita da engrenagem */}
      <div className={`flex flex-col leading-none ${s.overlap} relative z-10`}>
        <span
          className={`font-display font-extrabold uppercase tracking-[0.06em] ${s.title}`}
        >
          LABMAKER
        </span>
        <span
          className={`font-body font-medium uppercase tracking-[0.14em] mt-0.5 pl-4 opacity-95 ${s.subtitle}`}
        >
          IMAGINAR E CONSTRUIR
        </span>
      </div>
    </div>
  );
};
