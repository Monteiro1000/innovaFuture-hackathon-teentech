import React from 'react';

export interface LogoGuardianPromptProps {
  variant?: 'horizontal' | 'vertical' | 'icone';
  tone?: 'claro' | 'escuro' | 'mono';
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
  className?: string;
}

const HEIGHT_MAP: Record<'sm' | 'md' | 'lg' | 'xl', number> = {
  sm: 28,
  md: 34,
  lg: 44,
  xl: 56,
};

/**
 * Logo Oficial do Guardian Prompt — vinculada diretamente aos arquivos vetoriais
 * extraídos de `identidade_visual/Guandian Propt.pdf` (Página 2 - Logos Oficiais):
 * - tone="claro": Wordmark #D9CBE7 + Ícone #9847EE (`logo-guardian-claro.svg`)
 * - tone="mono": Versão branca #FFFFFF para alto contraste em fundos escuros (`logo-guardian-mono.svg`)
 * - tone="escuro": Versão #3F2757 para superfícies claras (`logo-guardian-escuro.svg`)
 */
export const LogoGuardianPrompt: React.FC<LogoGuardianPromptProps> = ({
  variant = 'horizontal',
  tone = 'claro',
  size = 'md',
  className = '',
}) => {
  const pxHeight = typeof size === 'number' ? size : HEIGHT_MAP[size];

  const isIconOnly = variant === 'icone' || variant === 'vertical';

  const src = isIconOnly
    ? tone === 'mono'
      ? '/images/logo-guardian-icone-mono.svg'
      : tone === 'escuro'
      ? '/images/logo-guardian-icone-escuro.svg'
      : '/images/logo-guardian-icone-claro.svg'
    : tone === 'mono'
    ? '/images/logo-guardian-mono.svg'
    : tone === 'escuro'
    ? '/images/logo-guardian-escuro.svg'
    : '/images/logo-guardian-claro.svg';

  return (
    <span
      className={`inline-flex items-center justify-center select-none shrink-0 ${className}`}
    >
      <img
        src={src}
        alt="Guardian Prompt"
        style={{ height: `${pxHeight}px`, width: 'auto' }}
        className="block object-contain shrink-0"
        draggable={false}
      />
    </span>
  );
};

export default LogoGuardianPrompt;
