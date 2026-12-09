import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, X, ArrowRight } from 'lucide-react';
import { Botao, Card } from '@/components/brand';
import { HeroSection } from '@/components/landing/HeroSection';
import { PlatformDynamicsSection } from '@/components/landing/PlatformDynamicsSection';
import { ProfilesShowcaseSection } from '@/components/landing/ProfilesShowcaseSection';
import { PricingSection } from '@/components/landing/PricingSection';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [modalDemoB2B, setModalDemoB2B] = useState(false);
  const [planoSelecionado, setPlanoSelecionado] = useState<string>(
    'Plano Piloto (R$ 149,00/mês por 3 meses)'
  );
  const [alunosModal, setAlunosModal] = useState<number>(150);
  const [demoSolicitada, setDemoSolicitada] = useState(false);

  const abrirModalPlano = (planoLabel?: string, alunos?: number) => {
    if (planoLabel) setPlanoSelecionado(planoLabel);
    if (typeof alunos === 'number') setAlunosModal(alunos);
    setDemoSolicitada(false);
    setModalDemoB2B(true);
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-12">
      {/* 1. HERO CINEMATOGRÁFICO COM CIBER-ESCUDO + PREVIEW FLUTUANTE DO AUDITOR */}
      <HeroSection onAbrirSolicitacao={(plano) => abrirModalPlano(plano)} />

      {/* 2. COMO FUNCIONA A DINÂMICA DA PLATAFORMA (4 ETAPAS + 3 PERFIS CONECTADOS) */}
      <PlatformDynamicsSection />

      {/* 3. VITRINE VISUAL DE PERFIS / BENEFÍCIOS + ÉTICA & CONFORMIDADE LEGAL */}
      <ProfilesShowcaseSection />

      {/* 4. SEÇÃO DE PREÇOS B2B OFICIAL + SIMULADOR INTERATIVO DE ALUNOS (50 A 500) */}
      <PricingSection
        onSelecionarPlano={(plano, alunos) => abrirModalPlano(plano, alunos)}
      />

      {/* 5. CTA FINAL DE CONVERSÃO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-2xl bg-[#3F2757] border border-[#3CC7E8]/40 px-7 py-8 sm:px-10 sm:py-10 text-white shadow-gp-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-16 w-64 h-64 rounded-full bg-[#9847EE]/35 blur-3xl"
          />

          <div className="relative z-10 space-y-2 max-w-xl">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3CC7E8]">
              Demonstração Interativa Completa
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
              Pronto para testar o Guardian Prompt como Aluno, Professor ou Direção?
            </h3>
            <p className="text-xs sm:text-sm text-[#D9CBE7]">
              Experimente agora o filtro local de privacidade em tempo real, a Liga de Turmas e os painéis 100% LGPD.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Botao
              variant="secundario"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('/entrar')}
            >
              Acessar Plataforma
            </Botao>
          </div>
        </motion.div>
      </section>

      {/* Modal de Solicitação Comercial / Piloto B2B */}
      {modalDemoB2B && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140B21]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-demo-titulo"
        >
          <Card className="max-w-md w-full space-y-4 relative gp-step-enter">
            <button
              type="button"
              onClick={() => setModalDemoB2B(false)}
              aria-label="Fechar janela"
              className="absolute top-4 right-4 p-1.5 rounded-lg gp-subtle-surface gp-text-secondary hover:gp-text-primary"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-[#8334DA] dark:text-[#3CC7E8]">
              <ShieldCheck className="w-4 h-4" />
              <span>Atendimento Escolar • Sem coleta de dados reais</span>
            </div>

            <div className="space-y-1">
              <h3 id="modal-demo-titulo" className="text-lg font-extrabold gp-text-primary">
                Solicitar proposta para sua escola
              </h3>
              <p className="text-xs font-semibold text-[#9847EE] dark:text-[#3CC7E8]">
                {planoSelecionado}
              </p>
            </div>

            {demoSolicitada ? (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 space-y-3 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <p className="text-xs sm:text-sm gp-text-primary font-semibold">
                  Solicitação registrada na demonstração! Enquanto isso, explore todos os perfis na plataforma ao vivo.
                </p>
                <Botao
                  variant="primario"
                  size="sm"
                  onClick={() => {
                    setModalDemoB2B(false);
                    navigate('/entrar');
                  }}
                >
                  Acessar Plataforma Agora
                </Botao>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDemoSolicitada(true);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold gp-text-secondary mb-1">
                    Nome da Escola ou Rede
                  </label>
                  <input
                    type="text"
                    defaultValue="Colégio Inovação Segura"
                    className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-sm focus:outline-none focus:border-[#9847EE]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold gp-text-secondary mb-1">
                    Estimativa de estudantes
                  </label>
                  <input
                    type="number"
                    min={50}
                    max={5000}
                    value={alunosModal}
                    onChange={(e) => setAlunosModal(Number(e.target.value) || 150)}
                    className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-sm focus:outline-none focus:border-[#9847EE]"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Botao
                    type="button"
                    variant="fantasma"
                    size="sm"
                    onClick={() => setModalDemoB2B(false)}
                  >
                    Cancelar
                  </Botao>
                  <Botao type="submit" variant="primario" size="sm">
                    Enviar solicitação
                  </Botao>
                </div>
              </form>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
