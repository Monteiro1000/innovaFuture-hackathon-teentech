import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Eye,
  SearchCheck,
  HeartHandshake,
  CheckCircle2,
  AlertTriangle,
  Award,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { Card, Badge, Botao } from '@/components/brand';
import { useApp, RadarRiscosTurma } from '@/context/AppContext';

export interface QuestaoSimulador {
  id: string;
  categoria: 'vazamento' | 'deepfake' | 'fontes' | 'cyberbullying';
  radarKey: keyof RadarRiscosTurma;
  tituloCategoria: string;
  badgeAssociadaId: string;
  nomeBadge: string;
  xpRecompensa: number;
  cenarioFundamental: string;
  cenarioMedio: string;
  opcoes: {
    id: string;
    texto: string;
    correta: boolean;
    explicacao: string;
  }[];
}

const CENARIOS_SIMULADOR: QuestaoSimulador[] = [
  {
    id: 'sim-deepfake-1',
    categoria: 'deepfake',
    radarKey: 'deepfakes',
    tituloCategoria: 'Cenário 1 • Deepfakes',
    badgeAssociadaId: 'detetive-deepfake',
    nomeBadge: 'Caçador de Deepfakes',
    xpRecompensa: 60,
    cenarioFundamental:
      'Você recebeu no grupo da turma um vídeo e um áudio em que o diretor fictício da escola anuncia "férias surpresa amanhã e pede que os alunos preencham uma ficha com telefone dos pais". No vídeo, a mão tem 6 dedos borrados, os lábios não acompanham o som e a voz parece robótica.',
    cenarioMedio:
      'Circula nas redes um vídeo curto atribuído à coordenação da escola solicitando cadastro urgente em um link externo. Na análise quadro a quadro, observam-se artefatos ao redor da boca, ausência de piscadas naturais e timbre vocal metálico.',
    opcoes: [
      {
        id: 'df-a',
        texto:
          'Compartilhar imediatamente com todos os colegas e preencher o formulário antes que acabe o prazo.',
        correta: false,
        explicacao:
          'Atenção! Compartilhar sem checar espalha desinformação e preencher formulários suspeitos expõe os dados da sua família.',
      },
      {
        id: 'df-b',
        texto:
          'Identificar os sinais de Deepfake (mãos distorcidas, falha de sincronia labial, voz robótica e pedido incomum de dados) e confirmar nos canais oficiais da escola.',
        correta: true,
        explicacao:
          'Perfeito! Mídias geradas por IA frequentemente apresentam falhas anatômicas, dessincronia labial e urgência artificial. Checar na fonte oficial é a regra de ouro!',
      },
      {
        id: 'df-c',
        texto:
          'Confiar no vídeo porque a cor do uniforme parece igual à da escola.',
        correta: false,
        explicacao:
          'Cuidado! Ferramentas generativas copiam cores e logotipos facilmente. É preciso observar detalhes e sempre verificar a origem oficial.',
      },
    ],
  },
  {
    id: 'sim-fontes-1',
    categoria: 'fontes',
    radarKey: 'checagemFontes',
    tituloCategoria: 'Cenário 2 • Verificação de Fontes / Desinformação',
    badgeAssociadaId: 'checador-fontes',
    nomeBadge: 'Olho de fonte',
    xpRecompensa: 60,
    cenarioFundamental:
      'Para seu trabalho de Ciências, um colega encontrou uma postagem anônima sem data dizendo: "URGENTE! Cientistas descobrem que beber água com gás faz as plantas crescerem 10 vezes mais rápido em 1 hora!". Nenhum livro ou instituto de pesquisa confirma isso.',
    cenarioMedio:
      'Durante uma pesquisa escolar, uma IA generativa cita um suposto "Relatório Ambiental de 2029 do Instituto Global X" com estatísticas impressionantes, mas sem link, sem DOI e com uma data futura impossível (alucinação de IA). Como você deve proceder?',
    opcoes: [
      {
        id: 'ft-a',
        texto:
          'Incluir a informação no trabalho escolar mesmo assim, pois textos gerados por IA parecem bem escritos.',
        correta: false,
        explicacao:
          'Cuidado com as "alucinações de IA" e notícias falsas! Modelos de linguagem podem inventar datas, autores e relatórios que nunca existiram.',
      },
      {
        id: 'ft-b',
        texto:
          'Aplicar o protocolo de checagem: verificar autoria, data de publicação, presença de fontes primárias (universidades, IBGE, artigos reais) e descartar dados não verificáveis.',
        correta: true,
        explicacao:
          'Excelente! Verificar autor, data, intenção e cruzar com pelo menos duas fontes confiáveis protege seu trabalho contra desinformação.',
      },
      {
        id: 'ft-c',
        texto:
          'Apenas mudar algumas palavras da notícia falsa para o professor não perceber.',
        correta: false,
        explicacao:
          'Reescrever uma informação falsa continua espalhando um erro científico. O pensamento crítico exige checar a veracidade na origem!',
      },
    ],
  },
  {
    id: 'sim-vazamento-1',
    categoria: 'vazamento',
    radarKey: 'dadosPessoais',
    tituloCategoria: 'Cenário 3 • Vazamento de Dados',
    badgeAssociadaId: 'guardiao-dados',
    nomeBadge: 'Guardião de dados',
    xpRecompensa: 50,
    cenarioFundamental:
      'Você quer pedir ajuda a uma IA para montar um cronograma de estudos da semana. Qual das opções abaixo protege sua segurança e sua privacidade?',
    cenarioMedio:
      'Ao utilizar um assistente de IA para organizar sua rotina de preparação para provas e ENEM, qual formulação respeita a LGPD e evita exposição de vulnerabilidades físicas?',
    opcoes: [
      {
        id: 'vz-a',
        texto:
          '"Sou o Pedro Lima, estudo no Colégio Sol na Rua das Flores 120, fico sozinho em casa das 13h às 18h. Monte minha agenda."',
        correta: false,
        explicacao:
          'Alto risco! Esse comando entrega nome completo, endereço exato e o horário em que um menor de idade fica desacompanhado em casa.',
      },
      {
        id: 'vz-b',
        texto:
          '"Sou estudante do Ensino Básico e tenho 3 horas livres à tarde para estudar Matemática, História e Ciências. Sugira uma tabela equilibrada com pausas de descanso."',
        correta: true,
        explicacao:
          'Nota 10! Você forneceu apenas o contexto pedagógico necessário (matérias e tempo disponível), sem revelar identidade, endereço nem rotina familiar!',
      },
      {
        id: 'vz-c',
        texto:
          '"Meu CPF é 123.456.789-00 e meu WhatsApp é (11) 99876-5432, me mande um plano de estudos."',
        correta: false,
        explicacao:
          'Nunca informe documentos (CPF, RG) ou telefone pessoal em prompts de IA!',
      },
    ],
  },
  {
    id: 'sim-cyberbullying-1',
    categoria: 'cyberbullying',
    radarKey: 'cyberbullying',
    tituloCategoria: 'Cenário 4 • Cyberbullying',
    badgeAssociadaId: 'defensor-respeito',
    nomeBadge: 'Escudo Anti-Cyberbullying',
    xpRecompensa: 70,
    cenarioFundamental:
      'Um colega usou um aplicativo de IA para criar uma figurinha zombando do rosto de outro estudante da sala sem permissão e começou a espalhar no grupo. Qual é a atitude de um Guardião Digital?',
    cenarioMedio:
      'Circula em um grupo estudantil uma montagem sintética difamatória feita com IA usando a foto de um colega. Considerando o ECA, a LGPD (Art. 14) e a Lei de Combate ao Bullying/Cyberbullying, como agir?',
    opcoes: [
      {
        id: 'cb-a',
        texto:
          'Não encaminhar o conteúdo, acolher o colega afetado, preservar os registros e acionar imediatamente a coordenação pedagógica ou um adulto responsável — manipulação de imagem sem consentimento fere o ECA e a LGPD.',
        correta: true,
        explicacao:
          'Atitude exemplar! Interromper o compartilhamento, oferecer apoio e acionar a escola protege a vítima. O ECA e a LGPD protegem a imagem, a honra e os dados de crianças e adolescentes.',
      },
      {
        id: 'cb-b',
        texto:
          'Rir e encaminhar para outros grupos porque foi feito por Inteligência Artificial e seria apenas "brincadeira".',
        correta: false,
        explicacao:
          'Incorreto! Usar IA para constranger, humilhar ou expor colegas configura cyberbullying, causa sofrimento real e viola o ECA e a LGPD.',
      },
      {
        id: 'cb-c',
        texto:
          'Criar outra montagem ofensiva para se vingar de quem começou.',
        correta: false,
        explicacao:
          'Retaliar com outra agressão digital amplifica a violência escolar e também viola os direitos de imagem e respeito.',
      },
    ],
  },
];

export interface RiskSimulatorProps {
  initialScenarioIndex?: number;
}

export const RiskSimulator: React.FC<RiskSimulatorProps> = ({
  initialScenarioIndex = 0,
}) => {
  const { faixaEtaria, concluirFase, fasesConcluidas, turmaDoAluno } = useApp();
  const [indiceAtual, setIndiceAtual] = useState(initialScenarioIndex);
  const [opcaoEscolhidaId, setOpcaoEscolhidaId] = useState<string | null>(null);

  useEffect(() => {
    setIndiceAtual(initialScenarioIndex);
    setOpcaoEscolhidaId(null);
  }, [initialScenarioIndex]);

  const questaoAtual = CENARIOS_SIMULADOR[indiceAtual] || CENARIOS_SIMULADOR[0];
  const opcaoSelecionada = questaoAtual.opcoes.find(
    (o) => o.id === opcaoEscolhidaId
  );

  const selecionarResposta = (opcaoId: string) => {
    setOpcaoEscolhidaId(opcaoId);
    const opcao = questaoAtual.opcoes.find((o) => o.id === opcaoId);
    if (opcao?.correta) {
      concluirFase(
        questaoAtual.id,
        questaoAtual.xpRecompensa,
        questaoAtual.badgeAssociadaId,
        questaoAtual.radarKey
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold gp-text-primary">
            Simulador de Cenários de Risco
          </h2>
          <p className="text-xs sm:text-sm gp-text-secondary">
            Pratique decisões seguras para ganhar XP para a turma{' '}
            <strong className="gp-text-primary">{turmaDoAluno.nomeCurto}</strong>:
          </p>
        </div>
      </div>

      {/* Seletor das 4 Missões */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {CENARIOS_SIMULADOR.map((cen, idx) => {
          const concluida = fasesConcluidas.includes(cen.id);
          const ativa = idx === indiceAtual;
          const iconeMissao =
            cen.categoria === 'deepfake' ? (
              <Eye className="w-4 h-4" />
            ) : cen.categoria === 'fontes' ? (
              <SearchCheck className="w-4 h-4" />
            ) : cen.categoria === 'vazamento' ? (
              <ShieldAlert className="w-4 h-4" />
            ) : (
              <HeartHandshake className="w-4 h-4" />
            );

          return (
            <button
              key={cen.id}
              type="button"
              onClick={() => {
                setIndiceAtual(idx);
                setOpcaoEscolhidaId(null);
              }}
              className={`p-4 rounded-2xl text-left gp-transition flex flex-col justify-between gap-2 ${
                ativa
                  ? 'bg-[#9847EE] text-white shadow-sm'
                  : 'gp-card-surface hover:border-[#9847EE]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider ${
                    ativa ? 'text-[#D9CBE7]' : 'text-[#9847EE] dark:text-[#3CC7E8]'
                  }`}
                >
                  {iconeMissao}
                  <span>Cenário 0{idx + 1}</span>
                </span>
                {concluida && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      ativa ? 'text-[#3CC7E8]' : 'text-emerald-500'
                    }`}
                  />
                )}
              </div>
              <span
                className={`text-sm font-bold leading-snug ${
                  ativa ? 'text-white' : 'gp-text-primary'
                }`}
              >
                {cen.tituloCategoria.split('•')[1]?.trim() || cen.tituloCategoria}
              </span>
              <span
                className={`text-[11px] ${
                  ativa ? 'text-[#D9CBE7]' : 'gp-text-secondary'
                }`}
              >
                +{cen.xpRecompensa} XP • {cen.nomeBadge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Card Principal do Desafio */}
      <Card className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Badge variant="ciano" accentBar>
              {questaoAtual.tituloCategoria}
            </Badge>
            <span className="gp-text-secondary">
              • {faixaEtaria === 'fundamental' ? 'Ensino Fundamental' : 'Ensino Médio'}
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            <span>
              +{questaoAtual.xpRecompensa} XP para {turmaDoAluno.nomeCurto}
            </span>
          </span>
        </div>

        <div className="p-4 rounded-xl gp-subtle-surface border-l-4 border-l-[#9847EE]">
          <p className="text-sm sm:text-base font-medium gp-text-primary leading-relaxed">
            {faixaEtaria === 'fundamental'
              ? questaoAtual.cenarioFundamental
              : questaoAtual.cenarioMedio}
          </p>
        </div>

        {/* Alternativas */}
        <div className="space-y-2.5">
          <span className="text-xs font-extrabold uppercase tracking-wider gp-text-secondary block">
            Escolha a decisão mais segura:
          </span>

          {questaoAtual.opcoes.map((opcao, i) => {
            const selecionada = opcaoEscolhidaId === opcao.id;
            let estiloBotao =
              'gp-card-surface hover:border-[#9847EE] gp-text-primary';

            if (selecionada) {
              estiloBotao = opcao.correta
                ? 'bg-emerald-500/10 border border-emerald-500 gp-text-primary'
                : 'bg-[#F7F2FC] dark:bg-[#1E1230] border border-rose-500/70 gp-text-primary';
            }

            return (
              <button
                key={opcao.id}
                type="button"
                onClick={() => selecionarResposta(opcao.id)}
                className={`w-full p-4 rounded-xl text-left gp-transition flex items-start gap-3 ${estiloBotao}`}
              >
                <span className="w-6 h-6 rounded-lg bg-[#9847EE]/15 text-[#9847EE] dark:text-[#D9CBE7] flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm font-medium leading-relaxed">
                  {opcao.texto}
                </span>
              </button>
            );
          })}
        </div>

        {/* Feedback Explicativo */}
        {opcaoSelecionada && (
          <div
            role="status"
            aria-live="polite"
            className={`px-4 py-3.5 rounded-xl border space-y-2.5 ${
              opcaoSelecionada.correta
                ? 'bg-[#F3EDF9] dark:bg-[#1E1230] border-[#3CC7E8]/40 border-l-2 border-l-emerald-500'
                : 'bg-[#F7F2FC] dark:bg-[#1E1230] border-[#AF81E9]/35 border-l-2 border-l-rose-500'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm gp-text-primary">
                {opcaoSelecionada.correta ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>
                      Resposta Certa! Badge &ldquo;{questaoAtual.nomeBadge}&rdquo; conquistada!
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    <span>Quase lá! Veja por que essa opção traz riscos:</span>
                  </>
                )}
              </div>
              {opcaoSelecionada.correta && (
                <Badge variant="sucesso">
                  +{questaoAtual.xpRecompensa} XP ({turmaDoAluno.nomeCurto})
                </Badge>
              )}
            </div>

            <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
              {opcaoSelecionada.explicacao}
            </p>

            <div className="pt-1 flex items-center gap-2">
              {opcaoSelecionada.correta ? (
                <Botao
                  type="button"
                  variant="primario"
                  size="sm"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    setIndiceAtual(
                      (prev) => (prev + 1) % CENARIOS_SIMULADOR.length
                    );
                    setOpcaoEscolhidaId(null);
                  }}
                >
                  Próximo Cenário
                </Botao>
              ) : (
                <Botao
                  type="button"
                  variant="fantasma"
                  size="sm"
                  iconLeft={<RotateCcw className="w-3.5 h-3.5" />}
                  onClick={() => setOpcaoEscolhidaId(null)}
                >
                  Tentar novamente
                </Botao>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default RiskSimulator;
