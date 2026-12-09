import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  Cpu,
  Trophy,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { Botao, Destaque, Badge } from '@/components/brand';

export interface HeroSectionProps {
  onAbrirSolicitacao: (planoInicial?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onAbrirSolicitacao,
}) => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden gp-gradient-hero text-white border-b border-white/10">
      {/* Arte Visual Principal do Projeto (Ciber-Escudo Óptico) */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/images/hero-cyber-shield.jpeg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center lg:object-right opacity-80"
        />
        {/* Overlay em gradiente cuidadosamente calibrado para contraste AAA no texto à esquerda */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(20,11,33,0.96) 0%, rgba(28,15,46,0.90) 44%, rgba(63,39,87,0.52) 76%, rgba(20,11,33,0.68) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,11,33,0.35) 0%, transparent 35%, rgba(20,11,33,0.75) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Coluna Esquerda: Choreography (Stagger) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div variants={itemVariants}>
              <Badge eyebrow variant="glass">
                LGPD Art. 14 • BNCC & Lei 14.533/2023
              </Badge>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="gp-h1 text-white tracking-tight"
            >
              <Destaque tone="claro">Não proíba a IA.</Destaque>{' '}
              <span className="block sm:inline">
                Proteja e ensine quem a usa.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-[#E6DCF2] text-sm sm:text-base lg:text-[1.06rem] max-w-xl leading-relaxed font-medium"
            >
              O <strong className="text-white">Guardian Prompt</strong> é a camada educativa e de privacidade que filtra dados sensíveis localmente no navegador do estudante, desenvolve pensamento crítico com missões gamificadas e entrega indicadores 100% anônimos para professores e direção escolar.
            </motion.p>

            {/* CTAs Principais */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center gap-3.5"
            >
              <Botao
                variant="primario"
                size="lg"
                iconRight={<ArrowRight className="w-4 h-4" />}
                onClick={() => navigate('/entrar')}
                className="shadow-gp-roxo-glow"
              >
                Acessar Plataforma
              </Botao>

              <Botao
                variant="secundario"
                size="lg"
                iconLeft={<Play className="w-4 h-4 fill-current" />}
                onClick={() => {
                  const el = document.getElementById('dinamica');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Ver como funciona
              </Botao>

              <button
                type="button"
                onClick={() => onAbrirSolicitacao('Plano Piloto (R$ 149/mês)')}
                className="px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#D9CBE7] hover:text-white border border-white/20 hover:border-[#3CC7E8]/60 bg-white/5 hover:bg-white/10 gp-transition"
              >
                Solicitar Piloto
              </button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-[#D9CBE7]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#3CC7E8]" />
                <span>100% Filtro Local antes da nuvem</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-[#AF81E9]" />
                <span>Zero dados pessoais de alunos</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#3CC7E8]" />
                <span>Liga Colaborativa por Turmas</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Coluna Direita: Preview Flutuante do Auditor de Prompts em Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -6, 0] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative rounded-2xl gp-glass-dark p-5 sm:p-6 space-y-4 overflow-hidden"
            >
              {/* Feixe luminoso sutil simulando varredura ativa do escudo local */}
              {!shouldReduceMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 gp-shield-scan"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(60,199,232,0.16) 50%, transparent 100%)',
                  }}
                />
              )}

              {/* Barra superior do mockup (sem bolinha pulsante e sem padding exagerado em Privacy by Design) */}
              <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3CC7E8] shrink-0" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                    Auditor Local Ativo
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#3CC7E8] tracking-wide">
                  Privacy by Design
                </span>
              </div>

              {/* Prompt interceptado (superfície roxa neutra limpa + destaque rose/coral puro, sem marrom) */}
              <div className="relative z-10 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9CBE7]">
                  Interceptado no navegador do aluno:
                </span>
                <div className="px-3.5 py-3 rounded-xl bg-[#190E2B]/85 border border-rose-400/40 border-l-2 border-l-rose-400 text-xs text-white/95 leading-relaxed">
                  &ldquo;Oi, me chamo{' '}
                  <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200 line-through">
                    Maria Souza
                  </span>
                  , CPF{' '}
                  <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200 line-through">
                    123.456.789-00
                  </span>
                  , da{' '}
                  <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200 line-through">
                    Escola Central
                  </span>
                  . Me ajude a pesquisar o Ciclo da Água.&rdquo;
                </div>
              </div>

              {/* Prompt Purificado */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-extrabold uppercase tracking-wider text-[#3CC7E8] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Prompt Purificado (100% Seguro)
                  </span>
                  <span className="font-bold text-emerald-300">0 PII na nuvem</span>
                </div>
                <div className="px-3.5 py-3 rounded-xl bg-[#2B1942]/80 border border-[#3CC7E8]/45 border-l-2 border-l-[#3CC7E8] text-xs text-white leading-relaxed">
                  &ldquo;Oi, me chamo{' '}
                  <span className="font-bold text-[#3CC7E8]">[NOME REMOVIDO]</span>, CPF{' '}
                  <span className="font-bold text-[#3CC7E8]">[CPF REMOVIDO]</span>, da{' '}
                  <span className="font-bold text-[#3CC7E8]">[ESCOLA REMOVIDA]</span>. Me ajude a pesquisar o Ciclo da Água.&rdquo;
                </div>
              </div>

              {/* Rodapé do preview com recompensa de turma */}
              <div className="relative z-10 pt-2 flex items-center justify-between gap-2 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-[#D9CBE7]">
                  <ShieldCheck className="w-4 h-4 text-[#3CC7E8] shrink-0" />
                  <span>
                    <strong className="text-white">CyberFalcao99</strong> • 9º Ano B
                  </span>
                </div>
                <span className="border-l-2 border-[#3CC7E8] pl-2.5 text-xs font-extrabold text-[#3CC7E8]">
                  +25 XP p/ Turma
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
