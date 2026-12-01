import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const DARSA_LOGO_SRC = '/assets/aistudio/maino_03_d8000777.png';

export const BrandCrestSvg: React.FC<{
  className?: string;
  primaryColor?: string;
  accentColor?: string;
}> = ({
  className = 'w-14 h-5',
}) => (
  <img
    src={DARSA_LOGO_SRC}
    alt="Darsa Impex"
    referrerPolicy="no-referrer"
    draggable={false}
    className={`object-contain select-none ${className}`}
  />
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const isDarkBg = variant === 'dark';

  const imgSizes = {
    sm: 'h-6 w-auto',
    md: 'h-8 md:h-9 w-auto',
    lg: 'h-10 md:h-11 w-auto',
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`inline-flex items-center rounded-xl transition-colors ${
          isDarkBg ? 'px-1 py-0.5' : 'bg-[#0B0F19] px-2.5 py-1 shadow-sm'
        }`}
      >
        <img
          src={DARSA_LOGO_SRC}
          alt="Darsa Impex Logo"
          referrerPolicy="no-referrer"
          draggable={false}
          className={`${imgSizes} object-contain shrink-0`}
        />
      </div>
      {showTagline && (
        <div className="hidden sm:block leading-none border-l border-amber-400/35 pl-3">
          <div
            className={`text-[10px] font-bold tracking-[0.18em] uppercase whitespace-nowrap ${
              isDarkBg ? 'text-amber-400' : 'text-amber-600'
            }`}
          >
            Sialkot · Since 2015
          </div>
          <div
            className={`mt-0.5 text-[10px] font-medium tracking-[0.12em] uppercase whitespace-nowrap ${
              isDarkBg ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Sports · Streetwear · Motorbike
          </div>
        </div>
      )}
    </div>
  );
};
