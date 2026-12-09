import React from 'react';
import {
  ShieldAlert,
  BrainCircuit,
  HeartHandshake,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { Botao } from './Botao';
import { Badge } from './BrandUI';

export type TipoAlertaAuditor = 'dados' | 'plagio' | 'emocional' | 'sucesso';

export interface AlertaAuditorProps {
  tipo: TipoAlertaAuditor;
  titulo: string;
  mensagem: string;
  trechosDestacados?: string[];
  sugestaoReformulacao?: string;
  onAplicarSugestao?: (sugestao: string) => void;
  descontoPontos?: number;
  className?: string;
}

/**
 * Componente <AlertaAuditor /> com estética limpa:
 * - Superfície neutra/roxa com barra lateral fina (`border-l-2`)
 * - Sem pílulas decorativas e sem tons amarronzados
 */
export const AlertaAuditor: React.FC<AlertaAuditorProps> = ({
  tipo,
  titulo,
  mensagem,
  trechosDestacados = [],
  sugestaoReformulacao,
  onAplicarSugestao,
  descontoPontos,
  className = '',
}) => {
  const config: Record<
    TipoAlertaAuditor,
    {
      icon: React.ReactNode;
      badgeLabel: string;
      badgeVariant: 'atencao' | 'roxo' | 'ciano' | 'sucesso';
      accentBorder: string;
      highlightText: string;
    }
  > = {
    dados: {
      icon: <ShieldAlert className="w-3.5 h-3.5 shrink-0" />,
      badgeLabel: 'Proteção de Dados Pessoais (LGPD)',
      badgeVariant: 'atencao',
      accentBorder: 'border-l-2 border-l-rose-500 dark:border-l-rose-400',
      highlightText: 'text-rose-600 dark:text-rose-300',
    },
    plagio: {
      icon: <BrainCircuit className="w-3.5 h-3.5 shrink-0" />,
      badgeLabel: 'Sugestão Pedagógica • Pensamento Crítico',
      badgeVariant: 'roxo',
      accentBorder: 'border-l-2 border-l-[#9847EE]',
      highlightText: 'text-[#8334DA] dark:text-[#AF81E9]',
    },
    emocional: {
      icon: <HeartHandshake className="w-3.5 h-3.5 shrink-0" />,
      badgeLabel: 'Acolhimento • Apoio Humano e Bem-Estar',
      badgeVariant: 'ciano',
      accentBorder: 'border-l-2 border-l-[#3CC7E8]',
      highlightText: 'text-[#0D7E9A] dark:text-[#3CC7E8]',
    },
    sucesso: {
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
      badgeLabel: 'Prompt Seguro e Consciente',
      badgeVariant: 'sucesso',
      accentBorder: 'border-l-2 border-l-emerald-500 dark:border-l-[#3CC7E8]',
      highlightText: 'text-emerald-700 dark:text-emerald-300',
    },
  };

  const current = config[tipo];

  return (
    <div
      role="region"
      aria-label={titulo}
      className={`rounded-2xl bg-white dark:bg-[#1E1230]/95 border border-[#AF81E9]/30 ${current.accentBorder} p-4 space-y-3 shadow-sm gp-transition ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant={current.badgeVariant} icon={current.icon} className="uppercase tracking-wider text-[11px]">
          {current.badgeLabel}
        </Badge>

        {typeof descontoPontos === 'number' && descontoPontos > 0 && (
          <span className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
            -{descontoPontos} pts no Placar
          </span>
        )}
      </div>

      <div className="space-y-1">
        <h4 className="text-sm sm:text-base font-extrabold gp-text-primary">
          {titulo}
        </h4>
        <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
          {mensagem}
        </p>
      </div>

      {trechosDestacados.length > 0 && (
        <div className="px-3.5 py-2.5 rounded-xl gp-subtle-surface space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider gp-text-secondary block">
            Trechos identificados:
          </span>
          <p className="text-xs font-semibold gp-text-primary leading-relaxed">
            {trechosDestacados.map((trecho, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="mx-1.5 opacity-40">•</span>}
                <span className={`font-bold ${current.highlightText}`}>
                  “{trecho}”
                </span>
              </React.Fragment>
            ))}
          </p>
        </div>
      )}

      {sugestaoReformulacao && (
        <div className="px-3.5 py-3 rounded-xl bg-[#F3EDF9] dark:bg-[#2A193D] border border-[#AF81E9]/35 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#8334DA] dark:text-[#3CC7E8]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Sugestão de reformulação segura:</span>
          </div>
          <p className="text-xs sm:text-sm font-medium gp-text-primary bg-white dark:bg-[#190F29] px-3 py-2.5 rounded-lg border border-[#D9CBE7] dark:border-[#AF81E9]/25">
            “{sugestaoReformulacao}”
          </p>
          {onAplicarSugestao && (
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <Botao
                type="button"
                variant="primario"
                size="sm"
                iconRight={<ArrowRight className="w-4 h-4" />}
                onClick={() => onAplicarSugestao(sugestaoReformulacao)}
              >
                Reformular meu prompt
              </Botao>
              <span className="text-[11px] gp-text-secondary">
                Substitui os dados expostos e pede um roteiro de estudo
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AlertaAuditor;
