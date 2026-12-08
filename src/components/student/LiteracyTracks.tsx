import React from 'react';
import {
  CheckCircle2,
  Play,
  ShieldAlert,
  Eye,
  SearchCheck,
  HeartHandshake,
} from 'lucide-react';
import { Card, Badge, Botao } from '@/components/brand';
import { useApp } from '@/context/AppContext';

interface EtapaTrilha {
  id: string;
  ordem: number;
  categoriaTag: string;
  tituloFundamental: string;
  descricaoFundamental: string;
  tituloMedio: string;
  descricaoMedio: string;
  xp: number;
  destinoAba: 'laboratorio' | 'simulador';
  cenarioIndex?: number;
  icone: React.ReactNode;
}

const ETAPAS_JORNADA: EtapaTrilha[] = [
  {
    id: 'sim-vazamento-1',
    ordem: 1,
    categoriaTag: 'Vazamento de Dados',
    tituloFundamental: 'Vazamento de Dados: O Segredo do Crachá Invisível',
    descricaoFundamental:
      'Aprenda por que nunca devemos digitar CPF, telefone, nome completo, escola ou bairro em conversas com IA.',
    tituloMedio: 'Vazamento de Dados: Privacidade em LLMs e LGPD (Art. 14)',
    descricaoMedio:
      'Entenda como dados pessoais inseridos em prompts podem vazar e pratique técnicas de anonimização local.',
    xp: 50,
    destinoAba: 'simulador',
    cenarioIndex: 2,
    icone: <ShieldAlert className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />,
  },
  {
    id: 'sim-deepfake-1',
    ordem: 2,
    categoriaTag: 'Deepfakes',
    tituloFundamental: 'Deepfakes: Caçadores de Vídeos e Áudios Falsos',
    descricaoFundamental:
      'Treine seus olhos e ouvidos para descobrir rostos borrados, falhas na fala e golpes com vídeos gerados por IA.',
    tituloMedio: 'Deepfakes: Análise Forense de Mídias Sintéticas e Golpes',
    descricaoMedio:
      'Identifique artefatos temporais, clonagem de voz e protocolos de checagem institucional contra engenharia social.',
    xp: 60,
    destinoAba: 'simulador',
    cenarioIndex: 0,
    icone: <Eye className="w-5 h-5 text-[#9847EE]" />,
  },
  {
    id: 'sim-fontes-1',
    ordem: 3,
    categoriaTag: 'Verificação de Fontes / Desinformação',
    tituloFundamental: 'Verificação de Fontes: Detetive Contra Fake News',
    descricaoFundamental:
      'Descubra como checar autor, data e livros confiáveis antes de acreditar em postagens virais ou respostas da IA.',
    tituloMedio: 'Verificação de Fontes: Alucinações de IA e Checagem Cruzada',
    descricaoMedio:
      'Detecte referências inventadas por modelos generativos e aplique checagem em fontes primárias e científicas.',
    xp: 60,
    destinoAba: 'simulador',
    cenarioIndex: 1,
    icone: <SearchCheck className="w-5 h-5 text-amber-500" />,
  },
  {
    id: 'sim-cyberbullying-1',
    ordem: 4,
    categoriaTag: 'Cyberbullying',
    tituloFundamental: 'Cyberbullying: Escudo de Respeito e Proteção (ECA)',
    descricaoFundamental:
      'Saiba o que fazer diante de montagens ofensivas feitas com IA, como acolher colegas e pedir ajuda de adultos.',
    tituloMedio: 'Cyberbullying & Ética Digital: ECA, LGPD e Marco Civil',
    descricaoMedio:
      'Analise responsabilidades legais sobre manipulação de imagem com IA, preservação de provas e cultura de paz digital.',
    xp: 70,
    destinoAba: 'simulador',
    cenarioIndex: 3,
    icone: <HeartHandshake className="w-5 h-5 text-emerald-500" />,
  },
];

export interface LiteracyTracksProps {
  onIrParaAba: (aba: 'laboratorio' | 'simulador', cenarioIdx?: number) => void;
}

export const LiteracyTracks: React.FC<LiteracyTracksProps> = ({ onIrParaAba }) => {
  const { faixaEtaria, setFaixaEtaria, fasesConcluidas, turmaDoAluno } = useApp();

  return (
    <div className="space-y-5">
      {/* Cabeçalho adaptado automaticamente à turma */}
      <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={faixaEtaria === 'fundamental' ? 'roxo' : 'ciano'}>
              Nível da Turma {turmaDoAluno.nomeCurto}:{' '}
              {faixaEtaria === 'fundamental' ? 'Ensino Fundamental' : 'Ensino Médio'}
            </Badge>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold gp-text-primary pt-1">
            {faixaEtaria === 'fundamental'
              ? 'Trilhas & Cenários de Risco — Ensino Fundamental'
              : 'Trilhas & Cenários de Risco — Ensino Médio'}
          </h2>
          <p className="text-xs gp-text-secondary">
            Complexidade adaptada automaticamente para a faixa etária da sua turma. Você também pode pré-visualizar o outro nível:
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-full gp-subtle-surface shrink-0">
          <button
            type="button"
            onClick={() => setFaixaEtaria('fundamental')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold gp-transition ${
              faixaEtaria === 'fundamental'
                ? 'bg-[#9847EE] text-white'
                : 'gp-text-secondary hover:gp-text-primary'
            }`}
          >
            Fundamental
          </button>
          <button
            type="button"
            onClick={() => setFaixaEtaria('medio')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold gp-transition ${
              faixaEtaria === 'medio'
                ? 'bg-[#9847EE] text-white'
                : 'gp-text-secondary hover:gp-text-primary'
            }`}
          >
            Ensino Médio
          </button>
        </div>
      </Card>

      {/* 4 Cards Interativos de Cenários de Risco */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ETAPAS_JORNADA.map((etapa) => {
          const concluida = fasesConcluidas.includes(etapa.id);

          return (
            <Card
              key={etapa.id}
              className="flex flex-col justify-between gap-4 hover:border-[#9847EE]"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl gp-subtle-surface flex items-center justify-center">
                      {concluida ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        etapa.icone
                      )}
                    </div>
                    <Badge variant={concluida ? 'sucesso' : 'roxo'}>
                      {concluida ? 'Concluída' : `+${etapa.xp} XP`}
                    </Badge>
                  </div>

                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full gp-subtle-surface gp-text-secondary">
                    {faixaEtaria === 'fundamental' ? 'Fundamental' : 'Ensino Médio'}
                  </span>
                </div>

                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#1AA3C4] dark:text-[#3CC7E8]">
                  {etapa.categoriaTag}
                </span>

                <h3 className="text-sm sm:text-base font-extrabold gp-text-primary">
                  {faixaEtaria === 'fundamental'
                    ? etapa.tituloFundamental
                    : etapa.tituloMedio}
                </h3>

                <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
                  {faixaEtaria === 'fundamental'
                    ? etapa.descricaoFundamental
                    : etapa.descricaoMedio}
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <Botao
                  variant="primario"
                  size="sm"
                  iconLeft={<Play className="w-3.5 h-3.5 fill-current" />}
                  onClick={() => onIrParaAba(etapa.destinoAba, etapa.cenarioIndex)}
                >
                  Praticar cenário
                </Botao>
                <span className="text-[11px] font-semibold gp-text-secondary">
                  Pontua para {turmaDoAluno.nomeCurto}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default LiteracyTracks;
