import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'claro' | 'destaque' | 'ciano' | 'escuro';
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

/**
 * Componente <Card /> com bordas sutis de 1px e sombra suave,
 * funcionando no Modo Claro e no Modo Escuro.
 */
export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  className = '',
  children,
  ...props
}) => {
  const variantClasses: Record<NonNullable<CardProps['variant']>, string> = {
    default: 'gp-card-surface',
    claro:
      'bg-[#F3EDF9] dark:bg-[#2A193D] text-[#3F2757] dark:text-white border border-[#D9CBE7] dark:border-[#AF81E9]/30',
    destaque:
      'gp-card-surface border-[#3CC7E8]/70 ring-1 ring-[#3CC7E8]/30',
    ciano:
      'bg-[#BCEFF9]/65 dark:bg-[#3CC7E8]/15 text-[#3F2757] dark:text-white border border-[#3CC7E8]/50',
    escuro:
      'bg-[#3F2757] text-white border border-[#AF81E9]/25 shadow-gp-md',
  };

  const paddingClasses: Record<NonNullable<CardProps['padding']>, string> = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={`rounded-2xl gp-transition ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export interface BadgeProps {
  variant?: 'roxo' | 'ciano' | 'lilas' | 'sucesso' | 'atencao' | 'escuro' | 'glass';
  eyebrow?: boolean;
  accentBar?: boolean;
  icon?: React.ReactNode | null;
  children: React.ReactNode;
  className?: string;
}

/**
 * Rótulo tipográfico limpo (Zero formato de pílula / zero caixa translúcida):
 * - eyebrow={true}: texto em caixa alta com tracking amplo + traço horizontal discreto
 * - padrão: hierarquia tipográfica pura na cor semântica da identidade visual
 * - accentBar={true}: separação sutil por borda lateral fina (`border-l-2 pl-2.5`)
 */
export const Badge: React.FC<BadgeProps> = ({
  variant = 'roxo',
  eyebrow = false,
  accentBar = false,
  icon = null,
  children,
  className = '',
}) => {
  const textClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
    roxo: 'text-[#8334DA] dark:text-[#AF81E9]',
    ciano: 'text-[#0D7E9A] dark:text-[#3CC7E8]',
    lilas: 'text-[#58436E] dark:text-[#D9CBE7]',
    sucesso: 'text-emerald-700 dark:text-emerald-400',
    atencao: 'text-rose-600 dark:text-rose-400',
    escuro: 'text-[#3F2757] dark:text-white',
    glass: 'text-[#3CC7E8]',
  };

  const barClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
    roxo: 'border-l-2 border-[#9847EE] pl-2.5',
    ciano: 'border-l-2 border-[#3CC7E8] pl-2.5',
    lilas: 'border-l-2 border-[#AF81E9] pl-2.5',
    sucesso: 'border-l-2 border-emerald-500 pl-2.5',
    atencao: 'border-l-2 border-rose-500 pl-2.5',
    escuro: 'border-l-2 border-[#3F2757] dark:border-[#AF81E9] pl-2.5',
    glass: 'border-l-2 border-[#3CC7E8] pl-2.5',
  };

  if (eyebrow) {
    return (
      <span
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] ${textClasses[variant]} ${className}`}
      >
        <span className="w-5 h-px bg-current opacity-75 shrink-0" aria-hidden="true" />
        <span>{children}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-bold leading-5 ${textClasses[variant]} ${
        accentBar ? barClasses[variant] : ''
      } ${className}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
};

export interface BarraProgressoProps {
  valor: number;
  maximo?: number;
  label?: string;
  sublabel?: string;
  tipo?: 'seguranca' | 'xp' | 'padrao';
  mostrarValor?: boolean;
  tone?: 'auto' | 'escuro';
  className?: string;
}

export const BarraProgresso: React.FC<BarraProgressoProps> = ({
  valor,
  maximo = 100,
  label,
  sublabel,
  tipo = 'seguranca',
  mostrarValor = true,
  tone = 'auto',
  className = '',
}) => {
  const percentual = Math.max(0, Math.min(100, Math.round((valor / maximo) * 100)));

  let barColorClass = 'bg-[#9847EE]';
  let statusText = 'Progresso';
  let statusIcon = <ShieldCheck className="w-4 h-4 text-[#3CC7E8]" />;

  if (tipo === 'seguranca') {
    if (percentual >= 85) {
      barColorClass = 'bg-emerald-500';
      statusText = 'Prompt Seguro';
      statusIcon = <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    } else if (percentual >= 50) {
      barColorClass = 'bg-[#9847EE]';
      statusText = 'Ajustes Recomendados';
      statusIcon = <Info className="w-4 h-4 text-[#9847EE] dark:text-[#AF81E9]" />;
    } else {
      barColorClass = 'bg-rose-500';
      statusText = 'Atenção Educativa';
      statusIcon = <AlertTriangle className="w-4 h-4 text-rose-500 dark:text-rose-400" />;
    }
  } else if (tipo === 'xp') {
    barColorClass = 'bg-[#3CC7E8]';
    statusText = 'Experiência (XP)';
    statusIcon = <Zap className="w-4 h-4 text-[#3CC7E8]" />;
  }

  const labelColor = tone === 'escuro' ? 'text-white' : 'gp-text-primary';

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {(label || mostrarValor) && (
        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
          <div className={`flex items-center gap-1.5 font-bold ${labelColor}`}>
            {statusIcon}
            <span>{label || statusText}</span>
          </div>
          {mostrarValor && (
            <span
              className={`font-extrabold text-xs tabular-nums ${
                tone === 'escuro'
                  ? 'text-[#3CC7E8]'
                  : 'text-[#8334DA] dark:text-[#3CC7E8]'
              }`}
            >
              {valor}/{maximo}
            </span>
          )}
        </div>
      )}

      <div
        className={`w-full h-2 rounded-full overflow-hidden ${
          tone === 'escuro'
            ? 'bg-white/15'
            : 'bg-[#D9CBE7]/60 dark:bg-white/15'
        }`}
        role="progressbar"
        aria-valuenow={valor}
        aria-valuemin={0}
        aria-valuemax={maximo}
        aria-label={label || statusText}
      >
        <div
          className={`h-full rounded-full gp-transition ${barColorClass}`}
          style={{ width: `${percentual}%` }}
        />
      </div>

      {sublabel && (
        <p
          className={`text-xs ${
            tone === 'escuro' ? 'text-[#D9CBE7]' : 'gp-text-secondary'
          }`}
        >
          {sublabel}
        </p>
      )}
    </div>
  );
};
