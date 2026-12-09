import React, { useState } from 'react';
import {
  Backpack,
  Presentation,
  Building2,
  ShieldCheck,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { Card, Destaque, PadraoBlocos, Badge, LogoGuardianPrompt } from '@/components/brand';
import { StudentAccessWizard } from './StudentAccessWizard';
import { InstitutionalLoginForm } from './InstitutionalLoginForm';

export type SelectedAuthRole = 'aluno' | 'professor' | 'gestor' | null;

export interface ProfileAccessFlowProps {
  compact?: boolean;
  initialRole?: SelectedAuthRole;
}

export const ProfileAccessFlow: React.FC<ProfileAccessFlowProps> = ({
  compact = false,
  initialRole = null,
}) => {
  const [perfilSelecionado, setPerfilSelecionado] =
    useState<SelectedAuthRole>(initialRole);

  const perfis = [
    {
      id: 'aluno' as const,
      titulo: 'Aluno',
      descricao:
        'Explorar missões, testar prompts com segurança e pontuar para sua turma.',
      selo: 'Sem dados pessoais • LGPD',
      cta: 'Acessar com apelido',
      icone: (
        <Backpack
          className="w-7 h-7 text-[#1AA3C4] dark:text-[#3CC7E8]"
          strokeWidth={1.8}
        />
      ),
    },
    {
      id: 'professor' as const,
      titulo: 'Professor',
      descricao:
        'Acompanhar trilhas, métricas anônimas de letramento e engajamento das turmas.',
      selo: 'Login institucional',
      cta: 'Acessar como professor',
      icone: (
        <Presentation
          className="w-7 h-7 text-[#9847EE] dark:text-[#AF81E9]"
          strokeWidth={1.8}
        />
      ),
    },
    {
      id: 'gestor' as const,
      titulo: 'Direção Escolar',
      descricao:
        'Visão geral da escola, conformidade LGPD/BNCC e gestão de turmas.',
      selo: 'Painel gestor',
      cta: 'Acessar como direção',
      icone: (
        <Building2
          className="w-7 h-7 text-[#1AA3C4] dark:text-[#3CC7E8]"
          strokeWidth={1.8}
        />
      ),
    },
  ];

  return (
    <div
      className={`relative overflow-hidden ${
        compact
          ? 'py-8'
          : 'min-h-[calc(100vh-12rem)] flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 lg:px-8'
      }`}
    >
      {!compact && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <PadraoBlocos variant="fundo" className="w-full max-w-4xl h-auto" />
        </div>
      )}

      <div className="relative z-10 max-w-5xl w-full mx-auto space-y-8 text-center">
        {/* Cabeçalho da etapa com Logo Oficial */}
        <div className="space-y-3">
          <div className="flex flex-col items-center gap-3">
            <LogoGuardianPrompt variant="horizontal" tone="escuro" size={38} className="dark:hidden" />
            <LogoGuardianPrompt variant="horizontal" tone="mono" size={38} className="hidden dark:inline-flex" />
            <Badge eyebrow variant="lilas">
              Acesso Seguro • LGPD Art. 14
            </Badge>
          </div>
          <h1 className="gp-h2 sm:text-4xl font-extrabold gp-text-primary">
            Quem está acessando o <Destaque>Guardian Prompt</Destaque>?
          </h1>
          <p className="text-xs sm:text-sm gp-text-secondary max-w-xl mx-auto">
            {perfilSelecionado === null
              ? 'Escolha seu perfil abaixo para entrar em uma experiência personalizada para sua jornada escolar.'
              : perfilSelecionado === 'aluno'
              ? 'Acesso rápido em 3 passos sem coletar nenhum dado pessoal.'
              : 'Use seu login institucional ou entre em um clique pelo modo demonstração.'}
          </p>
        </div>

        {/* Etapa 0: Seleção dos 3 Perfis */}
        {perfilSelecionado === null && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left pt-2 gp-step-enter">
            {perfis.map((item) => (
              <Card
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setPerfilSelecionado(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPerfilSelecionado(item.id);
                  }
                }}
                className="group cursor-pointer hover:border-[#9847EE] hover:-translate-y-1 flex flex-col justify-between space-y-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3CC7E8]"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-2xl gp-subtle-surface flex items-center justify-center group-hover:scale-105 gp-transition">
                      {item.icone}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                        item.id === 'aluno'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'gp-text-secondary'
                      }`}
                    >
                      {item.id === 'aluno' && <Lock className="w-3.5 h-3.5 shrink-0" />}
                      {item.selo}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold gp-text-primary">
                    {item.titulo}
                  </h2>

                  <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
                    {item.descricao}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#AF81E9]/15 flex items-center justify-between text-xs font-extrabold text-[#9847EE] dark:text-[#3CC7E8]">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 gp-transition" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Etapa 1A: Onboarding do Aluno (3 etapas, Zero PII) */}
        {perfilSelecionado === 'aluno' && (
          <StudentAccessWizard
            onVoltarPerfil={() => setPerfilSelecionado(null)}
          />
        )}

        {/* Etapa 1B: Login do Professor */}
        {perfilSelecionado === 'professor' && (
          <InstitutionalLoginForm
            role="professor"
            onVoltarPerfil={() => setPerfilSelecionado(null)}
          />
        )}

        {/* Etapa 1C: Login da Direção Escolar */}
        {perfilSelecionado === 'gestor' && (
          <InstitutionalLoginForm
            role="gestor"
            onVoltarPerfil={() => setPerfilSelecionado(null)}
          />
        )}
      </div>
    </div>
  );
};

export default ProfileAccessFlow;
