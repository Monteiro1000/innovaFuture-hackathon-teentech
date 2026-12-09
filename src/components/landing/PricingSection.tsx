import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Rocket,
  Building2,
  Users,
  Calculator,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Card, Badge, Botao, Destaque } from '@/components/brand';

export interface PricingSectionProps {
  onSelecionarPlano: (planoLabel: string, alunosSimulados?: number) => void;
}

function formatBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelecionarPlano,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [quantidadeAlunos, setQuantidadeAlunos] = useState<number>(150);

  const alunosValidos = Math.max(50, Math.min(500, quantidadeAlunos));
  const alunosAdicionais = Math.max(0, alunosValidos - 150);
  const valorMensalCalculado = 249 + alunosAdicionais * 1.5;
  const custoPorAluno = valorMensalCalculado / alunosValidos;

  const itensInclusosEscolar = [
    'Acesso à plataforma para estudantes (sem coleta de dados pessoais)',
    'Painel de acompanhamento dos professores (100% LGPD)',
    'Laboratório de prompts com auditor local automático (Privacy by Design)',
    'Trilhas educativas por faixa etária (Ensino Fundamental e Médio)',
    'Atividades gamificadas e Liga de Turmas por XP',
    'Atualizações contínuas e suporte técnico',
  ];

  return (
    <section
      id="precos"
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
        <Badge eyebrow variant="roxo">
          Modelo B2B Transparente
        </Badge>
        <h2 className="gp-h2 gp-text-primary">
          <Destaque>Planos acessíveis</Destaque> para transformar a segurança com IA na sua escola.
        </h2>
        <p className="text-sm sm:text-base gp-text-secondary">
          Comece validando com o <strong>Plano Piloto</strong> por 3 meses ou implante o <strong>Plano Escolar</strong> completo com previsibilidade total por estudante.
        </p>
      </motion.div>

      {/* Grid Principal: Plano Piloto + Plano Escolar (Recomendado) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 1. PLANO PILOTO (Validação Inicial) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          className="lg:col-span-5"
        >
          <Card className="h-full flex flex-col justify-between space-y-6 hover:border-[#AF81E9]">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#8334DA] dark:text-[#AF81E9]">
                  <Rocket className="w-4 h-4" />
                  Validação Inicial
                </span>
                <span className="text-xs font-bold gp-text-secondary">
                  3 primeiros meses
                </span>
              </div>

              <div>
                <h3 className="text-xl font-extrabold gp-text-primary">
                  Plano Piloto
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold gp-text-primary">
                    R$ 149,00
                  </span>
                  <span className="text-xs sm:text-sm font-semibold gp-text-secondary">
                    / mês
                  </span>
                </div>
                <p className="text-xs font-bold text-[#9847EE] dark:text-[#3CC7E8] mt-1">
                  Durante os 3 primeiros meses de implantação assistida
                </p>
              </div>

              <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
                Ideal para permitir que a escola valide a solução na prática, acompanhe o engajamento das turmas na Liga de XP e forneça feedback pedagógico antes da assinatura regular.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm gp-text-secondary pt-2 border-t border-[#AF81E9]/20">
                {[
                  'Implantação guiada com turmas-piloto da escola',
                  'Laboratório de Prompts com filtro local LGPD ativo',
                  'Painel anônimo para professores e direção escolar',
                  'Relatório de validação ao final dos 90 dias',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Botao
              variant="fantasma"
              size="lg"
              fullWidth
              iconRight={<ArrowRight className="w-4 h-4" />}
              onClick={() =>
                onSelecionarPlano('Plano Piloto (R$ 149,00/mês por 3 meses)', alunosValidos)
              }
              className="border-[#9847EE]/50 hover:bg-[#9847EE] hover:text-white"
            >
              Solicitar Piloto
            </Botao>
          </Card>
        </motion.div>

        {/* 2. PLANO ESCOLAR — RECOMENDADO (Destaque Visual) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.08 }}
          whileHover={shouldReduceMotion ? undefined : { y: -5 }}
          className="lg:col-span-7"
        >
          <div className="relative h-full rounded-2xl bg-[#3F2757] text-white border-2 border-[#3CC7E8] shadow-gp-lg p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-hidden">
            {/* Brilho sutil de fundo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#9847EE]/30 blur-3xl"
            />

            <div className="relative z-10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#3CC7E8]">
                  <span className="w-4 h-px bg-[#3CC7E8]" aria-hidden="true" />
                  Recomendado para Escolas
                </span>
                <span className="text-xs font-bold text-[#D9CBE7]">
                  Escala flexível: R$ 1,50 / aluno adicional
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  Plano Escolar
                </h3>
                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    R$ 249,00
                  </span>
                  <span className="text-sm font-semibold text-[#D9CBE7]">
                    / mês por escola
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="border-l-2 border-[#3CC7E8] pl-2.5 text-[#3CC7E8] font-extrabold">
                    Até 150 estudantes cadastrados (R$ 1,66 / aluno)
                  </span>
                  <span className="text-[#D9CBE7] font-semibold">
                    • + R$ 1,50 por estudante adicional / mês
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/15 space-y-2.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3CC7E8] block">
                  Tudo o que está incluso:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#E6DCF2]">
                  {itensInclusosEscolar.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3CC7E8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative z-10 pt-2">
              <Botao
                variant="secundario"
                size="lg"
                fullWidth
                iconRight={<ArrowRight className="w-4 h-4" />}
                onClick={() =>
                  onSelecionarPlano(
                    `Plano Escolar (${formatBRL(valorMensalCalculado)}/mês para ${alunosValidos} alunos)`,
                    alunosValidos
                  )
                }
                className="shadow-gp-glow"
              >
                Contratar para minha Escola
              </Botao>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SIMULADOR INTERATIVO DE ALUNOS (50 a 500 alunos) */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <Card className="border-[#9847EE]/35 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Controles do Simulador */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#9847EE]/15 text-[#9847EE] dark:text-[#3CC7E8] flex items-center justify-center">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold gp-text-primary">
                      Simulador de Investimento Escolar
                    </h3>
                    <p className="text-xs gp-text-secondary">
                      Ajuste a quantidade de estudantes (50 a 500) para calcular o valor mensal exato.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="slider-alunos-preco"
                    className="text-xs font-extrabold uppercase tracking-wider gp-text-secondary flex items-center gap-1.5"
                  >
                    <Users className="w-4 h-4 text-[#9847EE]" />
                    <span>Estudantes na escola</span>
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      aria-label="Quantidade de alunos"
                      min={50}
                      max={500}
                      step={5}
                      value={quantidadeAlunos}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!Number.isNaN(val)) {
                          setQuantidadeAlunos(val);
                        }
                      }}
                      onBlur={() => setQuantidadeAlunos(alunosValidos)}
                      className="w-24 px-3 py-1.5 rounded-xl gp-subtle-surface border border-[#AF81E9]/40 text-sm font-extrabold text-center gp-text-primary focus:outline-none focus:border-[#9847EE]"
                    />
                    <span className="text-xs font-bold gp-text-secondary">alunos</span>
                  </div>
                </div>

                <input
                  id="slider-alunos-preco"
                  type="range"
                  min={50}
                  max={500}
                  step={5}
                  value={alunosValidos}
                  onChange={(e) => setQuantidadeAlunos(Number(e.target.value))}
                  className="w-full h-2.5 rounded-full accent-[#9847EE] cursor-pointer"
                />

                <div className="flex justify-between text-[11px] font-bold gp-text-secondary">
                  <span>50 alunos</span>
                  <span className="text-[#9847EE] dark:text-[#3CC7E8]">
                    150 alunos (Base R$ 249)
                  </span>
                  <span>300 alunos</span>
                  <span>500 alunos</span>
                </div>
              </div>
            </div>

            {/* Resultado em Tempo Real */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-2xl gp-subtle-surface border border-[#9847EE]/30 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold gp-text-secondary">
                    Estimativa Plano Escolar
                  </span>
                  <span className="font-extrabold text-[#0D7E9A] dark:text-[#3CC7E8]">
                    {formatBRL(custoPorAluno)} / aluno
                  </span>
                </div>

                <motion.div
                  key={valorMensalCalculado}
                  initial={{ scale: shouldReduceMotion ? 1 : 0.96, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="text-3xl sm:text-4xl font-extrabold gp-text-primary"
                >
                  {formatBRL(valorMensalCalculado)}
                  <span className="text-sm font-semibold gp-text-secondary"> / mês</span>
                </motion.div>

                <div className="text-xs gp-text-secondary space-y-1 pt-2 border-t border-[#AF81E9]/25">
                  <div className="flex justify-between">
                    <span>Base escolar (até 150 alunos)</span>
                    <strong className="gp-text-primary">R$ 249,00</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      Estudantes adicionais ({alunosAdicionais} × R$ 1,50)
                    </span>
                    <strong className="gp-text-primary">
                      {formatBRL(alunosAdicionais * 1.5)}
                    </strong>
                  </div>
                </div>

                <div className="pt-1 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Ou comece no Plano Piloto por <strong>R$ 149,00/mês</strong> nos 3 primeiros meses.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* 3. FAIXA COMPLEMENTAR: REDES DE ENSINO & SETOR PÚBLICO */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <Card className="border-l-4 border-l-[#3CC7E8] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl gp-subtle-surface flex items-center justify-center shrink-0 text-[#9847EE] dark:text-[#3CC7E8]">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-lg font-extrabold gp-text-primary">
                  Redes de Ensino & Setor Público
                </h3>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  • BNCC & Lei nº 14.533/2023
                </span>
              </div>
              <p className="text-xs sm:text-sm gp-text-secondary max-w-2xl leading-relaxed">
                Contratação sob medida para redes privadas com múltiplas unidades, Secretarias de Educação e convênios públicos, atendendo integralmente à <strong>BNCC Computação</strong> e à <strong>Lei nº 14.533/2023 (PNED)</strong>.
              </p>
            </div>
          </div>

          <Botao
            variant="primario"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
            onClick={() =>
              onSelecionarPlano('Redes de Ensino & Setor Público (Sob medida)')
            }
            className="shrink-0"
          >
            Falar com a Equipe
          </Botao>
        </Card>
      </motion.div>
    </section>
  );
};

export default PricingSection;
