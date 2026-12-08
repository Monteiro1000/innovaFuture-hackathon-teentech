import React from 'react';
import { Trophy, Users, ShieldCheck, Sparkles } from 'lucide-react';
import { Card, Badge } from '@/components/brand';
import { useApp } from '@/context/AppContext';

export interface ClassLeagueBoardProps {
  compact?: boolean;
}

export const ClassLeagueBoard: React.FC<ClassLeagueBoardProps> = ({
  compact = false,
}) => {
  const { rankingLigaTurmas, turmaDoAluno } = useApp();

  const maxXP = Math.max(1, rankingLigaTurmas[0]?.xpTurma || 1);
  const listaExibida = compact
    ? rankingLigaTurmas.slice(0, 6)
    : rankingLigaTurmas;

  // Garante que a turma do aluno sempre apareça visível mesmo no modo compacto
  const alunoEstaNaLista = listaExibida.some((t) => t.id === turmaDoAluno.id);
  const turmasFinais = alunoEstaNaLista
    ? listaExibida
    : [...listaExibida.slice(0, 5), turmaDoAluno];

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#9847EE] dark:text-[#3CC7E8]" />
            <h3 className="text-base font-extrabold gp-text-primary">
              Liga de Turmas
            </h3>
          </div>
          <p className="text-xs gp-text-secondary">
            Pontuação colaborativa da escola • Zero ranking punitivo individual.
          </p>
        </div>

        <Badge variant="ciano" icon={<Users className="w-3.5 h-3.5" />}>
          Colaborativo
        </Badge>
      </div>

      <div className="space-y-2.5">
        {turmasFinais.map((turma) => {
          const posicaoReal =
            rankingLigaTurmas.findIndex((t) => t.id === turma.id) + 1;
          const isMinhaTurma = turma.id === turmaDoAluno.id;
          const pct = Math.max(18, Math.round((turma.xpTurma / maxXP) * 100));

          return (
            <div
              key={turma.id}
              className={`p-3 rounded-xl gp-transition border ${
                isMinhaTurma
                  ? 'bg-[#9847EE]/10 dark:bg-[#9847EE]/25 border-[#9847EE] ring-1 ring-[#3CC7E8]/40'
                  : 'gp-subtle-surface border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-extrabold shrink-0 ${
                      posicaoReal === 1
                        ? 'bg-[#3CC7E8] text-[#3F2757]'
                        : posicaoReal === 2
                        ? 'bg-[#9847EE] text-white'
                        : posicaoReal === 3
                        ? 'bg-[#AF81E9] text-[#3F2757]'
                        : 'bg-[#3F2757]/15 dark:bg-white/15 gp-text-primary'
                    }`}
                  >
                    {posicaoReal}º
                  </span>
                  <span className="font-extrabold gp-text-primary truncate">
                    {turma.nomeCurto}
                  </span>
                  {isMinhaTurma && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#3CC7E8]/20 text-[#0E7490] dark:text-[#3CC7E8] text-[10px] font-extrabold shrink-0">
                      <Sparkles className="w-2.5 h-2.5" />
                      Sua turma
                    </span>
                  )}
                </div>

                <span className="font-extrabold text-[#9847EE] dark:text-[#3CC7E8] shrink-0">
                  {turma.xpTurma.toLocaleString('pt-BR')} XP
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-[#D9CBE7]/55 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full gp-transition ${
                    isMinhaTurma ? 'bg-[#3CC7E8]' : 'bg-[#9847EE]'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-1 flex items-center gap-2 text-[11px] gp-text-secondary">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
        <span>
          Cada prompt purificado (+25 XP) e missão concluída sobe o placar coletivo da sua turma em tempo real.
        </span>
      </div>
    </Card>
  );
};

export default ClassLeagueBoard;
