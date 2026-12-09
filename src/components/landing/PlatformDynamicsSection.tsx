import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  UserCheck,
  ShieldAlert,
  Compass,
  Trophy,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Eye,
  SearchCheck,
  HeartHandshake,
  Backpack,
  Presentation,
  Building2,
  ArrowRight,
} from 'lucide-react';
import { Card, Badge, Destaque, Botao } from '@/components/brand';
import { StudentAvatar } from '@/components/auth/StudentAvatars';

interface EtapaDinamica {
  id: string;
  numero: string;
  tituloCurto: string;
  tituloCompleto: string;
  badge: string;
  descricao: string;
  destaques: string[];
  icone: React.ReactNode;
}

const ETAPAS_DINAMICA: EtapaDinamica[] = [
  {
    id: 'acesso-anonimo',
    numero: '01',
    tituloCurto: 'Acesso Anônimo',
    tituloCompleto: 'Acesso Anônimo (Zero Dados Pessoais)',
    badge: 'LGPD Art. 14 • Zero PII',
    descricao:
      'O estudante nunca cadastra nome real, CPF, telefone ou e-mail. Ele entra em segundos escolhendo um Nick criativo, um Personagem (Avatar) e sua Turma — e o próprio campo de nick bloqueia dados pessoais em tempo real.',
    destaques: [
      'Validação educativa instantânea contra e-mail, CPF, telefone e nome composto',
      '8 avatares exclusivos na identidade visual da plataforma',
      'Complexidade das trilhas adaptada automaticamente à série (Fundamental ou Médio)',
    ],
    icone: <UserCheck className="w-4 h-4" />,
  },
  {
    id: 'auditoria-local',
    numero: '02',
    tituloCurto: 'Auditoria Local',
    tituloCompleto: 'Auditoria Local em Tempo Real (Privacy by Design)',
    badge: '100% no Dispositivo',
    descricao:
      'Antes que qualquer texto chegue a uma IA externa, o filtro local roda diretamente no dispositivo do aluno, intercepta e mascara nomes, CPFs, telefones, endereços e escola, exibindo um feedback educativo imediato.',
    destaques: [
      'Mascaramento instantâneo antes da nuvem (zero vazamento de PII)',
      'Comparativo didático entre o texto original e o prompt purificado',
      'Incentivo à pesquisa autoral em vez de pedidos de trabalho pronto',
    ],
    icone: <ShieldAlert className="w-4 h-4" />,
  },
  {
    id: 'missoes-risco',
    numero: '03',
    tituloCurto: 'Missões & Riscos',
    tituloCompleto: 'Missões e Cenários de Risco por Faixa Etária',
    badge: 'Fundamental & Médio',
    descricao:
      'Trilhas práticas simulam dilemas reais do cotidiano digital dos estudantes, com vocabulário e profundidade calibrados para Ensino Fundamental e Ensino Médio.',
    destaques: [
      'Vazamento de Dados e exposição de rotina',
      'Deepfakes visuais, clonagem de voz e golpes',
      'Verificação de Fontes / Desinformação e Cyberbullying (ECA + LGPD)',
    ],
    icone: <Compass className="w-4 h-4" />,
  },
  {
    id: 'liga-paineis',
    numero: '04',
    tituloCurto: 'Liga XP & Painéis',
    tituloCompleto: 'Liga de Turmas por XP & Painéis LGPD',
    badge: 'BNCC & Lei nº 14.533/2023',
    descricao:
      'Cada prompt purificado e missão concluída soma XP coletivo para a turma (gamificação colaborativa, sem ranking punitivo individual). Professores e Direção acompanham métricas agregadas e relatórios de conformidade.',
    destaques: [
      'Placar colaborativo entre turmas que engaja sem expor alunos',
      'Radar Pedagógico de Riscos para o professor saber o que trabalhar em sala',
      'Relatório executivo de conformidade LGPD, BNCC Computação e Lei nº 14.533/2023',
    ],
    icone: <Trophy className="w-4 h-4" />,
  },
];

export const PlatformDynamicsSection: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [etapaAtivaIdx, setEtapaAtivaIdx] = useState(0);

  const etapaAtual = ETAPAS_DINAMICA[etapaAtivaIdx];

  const renderMockupVisual = () => {
    switch (etapaAtual.id) {
      case 'acesso-anonimo':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
              <span className="font-extrabold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#3CC7E8]" />
                Onboarding do Aluno (Etapa 1 de 3)
              </span>
              <span className="text-[11px] font-bold text-emerald-300">
                Zero Dados Pessoais
              </span>
            </div>

            <div className="space-y-2">
              <div className="px-3.5 py-2.5 rounded-xl bg-[#190E2B]/85 border border-rose-400/45 border-l-2 border-l-rose-400 flex items-center justify-between gap-2 text-xs">
                <span className="text-rose-200 line-through font-mono">
                  maria.souza@escola.com
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-300">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Bloqueado
                </span>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#2B1942]/80 border border-[#3CC7E8]/55 border-l-2 border-l-[#3CC7E8] flex items-center justify-between gap-2 text-xs">
                <span className="text-white font-extrabold">CyberFalcao99</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Apelido Seguro
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-1">
              {['falcao-cyber', 'robo-guardiao', 'coruja-digital', 'raposa-pixel'].map(
                (av, i) => (
                  <div
                    key={av}
                    className={`p-2 rounded-xl flex flex-col items-center gap-1 border ${
                      i === 0
                        ? 'bg-[#9847EE]/35 border-[#3CC7E8]'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <StudentAvatar avatarId={av} size={38} className="rounded-lg" />
                    <span className="text-[10px] text-[#D9CBE7] font-bold">
                      {i === 0 ? 'Ativo' : 'Avatar'}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        );

      case 'auditoria-local':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
              <span className="font-extrabold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#3CC7E8]" />
                Filtro Local Privacy by Design
              </span>
              <span className="text-[11px] font-bold text-[#3CC7E8]">
                Execução no Dispositivo
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                'CPF → [CPF REMOVIDO]',
                'Telefone → [TELEFONE REMOVIDO]',
                'Escola → [ESCOLA REMOVIDA]',
                'Endereço → [ENDEREÇO REMOVIDO]',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-white/10 border border-[#AF81E9]/35 text-[11px] font-bold text-[#E6DCF2]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-black/35 border border-emerald-400/40 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-extrabold text-emerald-300">
                  Feedback Educativo Instantâneo
                </span>
                <span className="font-extrabold text-[#3CC7E8]">+25 XP • 9º Ano B</span>
              </div>
              <p className="text-xs text-[#D9CBE7] leading-relaxed">
                Seus dados pessoais foram protegidos localmente antes do envio. Você ganhou XP para sua turma e liberou o roteiro de pesquisa!
              </p>
            </div>
          </div>
        );

      case 'missoes-risco':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
              <span className="font-extrabold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#3CC7E8]" />
                4 Eixos de Cenários de Risco
              </span>
              <span className="text-[11px] font-bold text-[#D9CBE7]">
                Fundamental & Médio
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  titulo: 'Vazamento de Dados',
                  sub: 'Proteção de PII & LGPD',
                  icon: <Lock className="w-4 h-4 text-[#3CC7E8]" />,
                },
                {
                  titulo: 'Deepfakes',
                  sub: 'Vídeos e áudios sintéticos',
                  icon: <Eye className="w-4 h-4 text-[#AF81E9]" />,
                },
                {
                  titulo: 'Verificação de Fontes',
                  sub: 'Alucinações & fake news',
                  icon: <SearchCheck className="w-4 h-4 text-[#3CC7E8]" />,
                },
                {
                  titulo: 'Cyberbullying',
                  sub: 'ECA, empatia e respeito',
                  icon: <HeartHandshake className="w-4 h-4 text-emerald-300" />,
                },
              ].map((m) => (
                <div
                  key={m.titulo}
                  className="p-3 rounded-xl bg-white/8 border border-white/12 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    {m.icon}
                    <span className="text-[10px] font-bold text-[#3CC7E8]">+60 XP</span>
                  </div>
                  <div className="text-xs font-extrabold text-white">{m.titulo}</div>
                  <div className="text-[10px] text-[#D9CBE7]">{m.sub}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'liga-paineis':
      default:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
              <span className="font-extrabold text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#3CC7E8]" />
                Liga Colaborativa + Radar LGPD
              </span>
              <span className="text-[11px] font-bold text-emerald-300">
                100% Anônimo
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { turma: '1º lugar • 3º Ano EM', xp: '2.860 XP', pct: '100%', cor: 'bg-[#3CC7E8]' },
                { turma: '2º lugar • 1º Ano EM', xp: '2.780 XP', pct: '94%', cor: 'bg-[#9847EE]' },
                { turma: '3º lugar • 9º Ano B (Sua turma)', xp: '2.545 XP', pct: '88%', cor: 'bg-[#AF81E9]' },
              ].map((row) => (
                <div key={row.turma} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-white">
                    <span>{row.turma}</span>
                    <span className="text-[#3CC7E8]">{row.xp}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className={`h-full rounded-full ${row.cor}`} style={{ width: row.pct }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-white/8 border border-white/12 flex items-center justify-between text-[11px]">
              <span className="text-[#D9CBE7] font-semibold">
                Painel Direção & Professor:
              </span>
              <span className="font-extrabold text-emerald-300">
                BNCC 89% • Lei 14.533
              </span>
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="dinamica"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-20"
    >
      {/* Cabeçalho da Seção */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl space-y-3"
      >
        <Badge eyebrow variant="ciano">
          Dinâmica da Plataforma
        </Badge>
        <h2 className="gp-h2 gp-text-primary">
          <Destaque>Como o Guardian Prompt</Destaque> protege e educa na prática.
        </h2>
        <p className="text-sm sm:text-base gp-text-secondary leading-relaxed">
          Explore as 4 etapas da jornada que une privacidade técnica (<em>Privacy by Design</em>), gamificação colaborativa entre turmas e governança pedagógica anônima.
        </p>
      </motion.div>

      {/* Stepper / Tabs Clicáveis com Indicador Deslizante (layoutId) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 p-1.5 rounded-2xl gp-card-surface">
        {ETAPAS_DINAMICA.map((etapa, idx) => {
          const ativa = idx === etapaAtivaIdx;
          return (
            <button
              key={etapa.id}
              type="button"
              onClick={() => setEtapaAtivaIdx(idx)}
              className={`relative px-3.5 py-3 rounded-xl text-left gp-transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3CC7E8] ${
                ativa ? 'text-white' : 'gp-text-secondary hover:gp-text-primary'
              }`}
            >
              {ativa && (
                <motion.div
                  layoutId="dinamica-active-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#3F2757] dark:bg-[#9847EE] shadow-sm"
                />
              )}
              <div className="relative z-10 flex items-center gap-2.5">
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                    ativa
                      ? 'bg-[#3CC7E8] text-[#3F2757]'
                      : 'gp-subtle-surface gp-text-primary'
                  }`}
                >
                  {etapa.numero}
                </span>
                <div className="min-w-0">
                  <span className="block text-xs sm:text-sm font-extrabold truncate">
                    {etapa.tituloCurto}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Painel Detalhado da Etapa Selecionada + Mockup Glassmorphism */}
      <Card padding="lg" className="overflow-hidden border-[#AF81E9]/35">
        <AnimatePresence mode="wait">
          <motion.div
            key={etapaAtual.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Texto Explicativo */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                <span className="text-[#8334DA] dark:text-[#AF81E9] font-extrabold">
                  Etapa {etapaAtual.numero} de 04
                </span>
                <span className="opacity-40 gp-text-secondary">•</span>
                <span className="text-[#0D7E9A] dark:text-[#3CC7E8] font-bold">
                  {etapaAtual.badge}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold gp-text-primary leading-tight">
                {etapaAtual.tituloCompleto}
              </h3>

              <p className="text-sm gp-text-secondary leading-relaxed">
                {etapaAtual.descricao}
              </p>

              <ul className="space-y-2.5">
                {etapaAtual.destaques.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold gp-text-primary"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Botao
                  variant="primario"
                  size="sm"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                  onClick={() => navigate('/entrar')}
                >
                  Testar esta etapa ao vivo
                </Botao>
                {etapaAtivaIdx < ETAPAS_DINAMICA.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setEtapaAtivaIdx((prev) => prev + 1)}
                    className="text-xs font-extrabold text-[#9847EE] dark:text-[#3CC7E8] hover:underline underline-offset-4"
                  >
                    Próxima etapa ({ETAPAS_DINAMICA[etapaAtivaIdx + 1].tituloCurto}) →
                  </button>
                )}
              </div>
            </div>

            {/* Mockup Estilizado em Glassmorphism */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl gp-glass-dark p-5 sm:p-6 text-white overflow-hidden">
                {!shouldReduceMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#3CC7E8]/20 blur-2xl"
                  />
                )}
                <div className="relative z-10">{renderMockupVisual()}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Card>

      {/* Complemento Visual: Como os 3 Perfis se Conectam */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold gp-text-primary">
            Um ecossistema conectado para toda a escola
          </h3>
          <span className="text-xs font-semibold gp-text-secondary">
            Aluno → Professor → Direção em tempo real (100% LGPD)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              titulo: 'Aluno',
              papel: 'Aprende e pontua com segurança',
              texto:
                'Acessa com nick e avatar, purifica prompts no filtro local (+25 XP) e completa cenários de risco somando pontos na Liga da sua turma.',
              rota: '/entrar',
              cta: 'Ver jornada do Aluno',
              icone: <Backpack className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />,
              borda: 'border-t-4 border-t-[#3CC7E8]',
            },
            {
              titulo: 'Professor',
              papel: 'Diagnostica e orienta a turma',
              texto:
                'Recebe o Radar Pedagógico de Riscos em tempo real (sem ver conversas ou nomes reais) e acompanha habilidades da BNCC Computação.',
              rota: '/professor',
              cta: 'Ver Painel do Professor',
              icone: <Presentation className="w-5 h-5 text-[#9847EE]" />,
              borda: 'border-t-4 border-t-[#9847EE]',
            },
            {
              titulo: 'Direção Escolar',
              papel: 'Governa e comprova conformidade',
              texto:
                'Monitora ocupação do plano, engajamento das turmas na Liga e gera Relatórios de Conformidade LGPD & Lei nº 14.533/2023 em 1 clique.',
              rota: '/gestor',
              cta: 'Ver Painel da Direção',
              icone: <Building2 className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />,
              borda: 'border-t-4 border-t-[#3F2757] dark:border-t-[#AF81E9]',
            },
          ].map((perfil, i) => (
            <motion.div
              key={perfil.titulo}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : i * 0.08 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <Card className={`h-full flex flex-col justify-between space-y-4 ${perfil.borda}`}>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl gp-subtle-surface flex items-center justify-center">
                      {perfil.icone}
                    </div>
                    <span className="text-[11px] font-bold gp-text-secondary">
                      Perfil 0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold gp-text-primary">
                      {perfil.titulo}
                    </h4>
                    <span className="text-xs font-bold text-[#9847EE] dark:text-[#3CC7E8]">
                      {perfil.papel}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
                    {perfil.texto}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(perfil.rota)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9847EE] dark:text-[#3CC7E8] hover:underline underline-offset-4 pt-1"
                >
                  <span>{perfil.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformDynamicsSection;
