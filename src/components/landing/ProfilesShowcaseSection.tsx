import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  Scale,
  Heart,
  EyeOff,
  Cpu,
  Backpack,
  Presentation,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import { Card, Badge, Destaque } from '@/components/brand';
import { StudentAvatar } from '@/components/auth/StudentAvatars';

interface ProfileVisualCardProps {
  imageSrc: string;
  imageAlt: string;
  tag: string;
  titulo: string;
  beneficios: string[];
  fallbackVisual: React.ReactNode;
  index: number;
}

const ProfileVisualCard: React.FC<ProfileVisualCardProps> = ({
  imageSrc,
  imageAlt,
  tag,
  titulo,
  beneficios,
  fallbackVisual,
  index,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : index * 0.08 }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="h-full"
    >
      <Card
        padding="none"
        className="h-full overflow-hidden flex flex-col hover:border-[#9847EE] group"
      >
        {/* Container de Imagem Otimizado (16:10) com Fallback Elegante */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241338]">
          {!imgFailed ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover group-hover:scale-105 gp-transition"
            />
          ) : (
            <div className="w-full h-full relative">{fallbackVisual}</div>
          )}

          {/* Gradiente inferior sutil + rótulo tipográfico limpo */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#140B21]/90 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-3 left-4 border-l-2 border-[#3CC7E8] pl-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
            {tag}
          </span>
        </div>

        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-extrabold gp-text-primary">
              {titulo}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm gp-text-secondary">
              {beneficios.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export const ProfilesShowcaseSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-20">
      {/* VITRINE VISUAL DE PERFIS E BENEFÍCIOS */}
      <section
        id="perfis"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl space-y-2.5"
        >
          <Badge eyebrow variant="roxo">
            Experiência Sob Medida
          </Badge>
          <h2 className="gp-h2 gp-text-primary">
            <Destaque>Benefícios claros</Destaque> para quem aprende, ensina e lidera.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Estudantes */}
          <ProfileVisualCard
            index={0}
            imageSrc="/images/perfil-aluno.jpg"
            imageAlt="Estudante utilizando o Laboratório de Prompts do Guardian Prompt"
            tag="Para Estudantes"
            titulo="Autonomia sem exposição de dados"
            beneficios={[
              'Entrada divertida com Nick e Avatar sem pedir dados pessoais',
              'Feedback em tempo real que explica o risco sem punição',
              'Liga colaborativa que transforma segurança em conquista da turma',
            ]}
            fallbackVisual={
              <div className="w-full h-full gp-gradient-hero p-5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#3CC7E8]/20 blur-xl" />
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <StudentAvatar avatarId="falcao-cyber" size={40} className="rounded-xl" />
                    <div>
                      <span className="block text-xs font-extrabold text-white">CyberFalcao99</span>
                      <span className="text-[10px] text-[#3CC7E8] font-bold">9º Ano B • +25 XP</span>
                    </div>
                  </div>
                  <Backpack className="w-5 h-5 text-[#D9CBE7]" />
                </div>
                <div className="p-2.5 rounded-xl bg-white/10 border border-[#3CC7E8]/35 text-[11px] text-[#E6DCF2] relative z-10 mb-5">
                  <span className="text-[#3CC7E8] font-bold">✓ Prompt purificado:</span> roteiro liberado com 100/100 de segurança!
                </div>
              </div>
            }
          />

          {/* Card 2: Professores */}
          <ProfileVisualCard
            index={1}
            imageSrc="/images/perfil-professor.jpg"
            imageAlt="Professor acompanhando o Radar Pedagógico anônimo"
            tag="Para Professores"
            titulo="Mapa pedagógico sem vigiar alunos"
            beneficios={[
              'Radar agregado dos principais riscos da turma para guiar aulas',
              'Códigos de turma em 1 clique e trilhas alinhadas à BNCC',
              'Conformidade automática com LGPD sem acesso a conversas privadas',
            ]}
            fallbackVisual={
              <div className="w-full h-full gp-gradient-hero p-5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -left-6 -bottom-6 w-28 h-28 rounded-full bg-[#9847EE]/30 blur-xl" />
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-xs font-extrabold text-white">Radar Pedagógico • 9ºB</span>
                  <Presentation className="w-5 h-5 text-[#3CC7E8]" />
                </div>
                <div className="space-y-2 relative z-10 mb-5">
                  {[
                    { label: 'Dados Pessoais (PII)', w: '78%', cor: 'bg-[#9847EE]' },
                    { label: 'Fontes / Fake News', w: '56%', cor: 'bg-[#3CC7E8]' },
                    { label: 'Deepfakes', w: '44%', cor: 'bg-[#AF81E9]' },
                  ].map((b) => (
                    <div key={b.label} className="space-y-0.5">
                      <div className="text-[10px] text-[#D9CBE7] font-semibold">{b.label}</div>
                      <div className="h-1.5 w-full rounded-full bg-white/15">
                        <div className={`h-full rounded-full ${b.cor}`} style={{ width: b.w }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            }
          />

          {/* Card 3: Direção Escolar */}
          <ProfileVisualCard
            index={2}
            imageSrc="/images/perfil-direcao.jpg"
            imageAlt="Direção escolar analisando conformidade LGPD e BNCC"
            tag="Para Direção Escolar"
            titulo="Governança, LGPD e Lei nº 14.533/2023"
            beneficios={[
              'Visão consolidada de todas as turmas, docentes e engajamento',
              '100% de proteção local comprovada antes de qualquer nuvem',
              'Relatório de Conformidade (LGPD & BNCC) pronto para PDF',
            ]}
            fallbackVisual={
              <div className="w-full h-full gp-gradient-hero p-5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-32 h-32 rounded-full bg-[#3CC7E8]/20 blur-xl" />
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-xs font-extrabold text-white">Painel Executivo</span>
                  <Building2 className="w-5 h-5 text-[#AF81E9]" />
                </div>
                <div className="grid grid-cols-2 gap-2 relative z-10 mb-5">
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                    <div className="text-base font-extrabold text-[#3CC7E8]">100%</div>
                    <div className="text-[10px] text-[#D9CBE7]">Bloqueio local LGPD</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                    <div className="text-base font-extrabold text-white">132/150</div>
                    <div className="text-[10px] text-[#D9CBE7]">Alunos ativos</div>
                  </div>
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* ÉTICA & CONFORMIDADE LEGAL */}
      <section
        id="etica"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl space-y-2"
        >
          <Badge eyebrow variant="roxo">
            Ética e Conformidade
          </Badge>
          <h2 className="gp-h2 gp-text-primary">
            <Destaque>Proteção jurídica e técnica</Destaque> desde a primeira linha de código.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              titulo: 'LGPD (Art. 14)',
              desc: 'Lei nº 13.709/2018: proteção prioritária de menores e zero dados pessoais coletados.',
              icon: <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
            },
            {
              titulo: 'Lei nº 14.533/2023',
              desc: 'Política Nacional de Educação Digital (PNED) e BNCC Computação integradas.',
              icon: <Scale className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />,
            },
            {
              titulo: 'ECA',
              desc: 'Proteção integral de crianças e adolescentes também contra cyberbullying e deepfakes.',
              icon: <Heart className="w-5 h-5 text-[#9847EE] dark:text-[#AF81E9]" />,
            },
            {
              titulo: 'Zero Dados Reais',
              desc: 'Estudantes usam apenas apelido seguro e avatar; painéis exibem dados agregados.',
              icon: <EyeOff className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
            },
            {
              titulo: 'Filtro 100% Local',
              desc: 'O auditor roda no navegador do aluno, bloqueando PII antes de qualquer envio.',
              icon: <Cpu className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />,
            },
          ].map((item, i) => (
            <motion.div
              key={item.titulo}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : i * 0.05 }}
            >
              <Card padding="sm" className="h-full space-y-2.5 hover:border-[#3CC7E8]/60">
                {item.icon}
                <h3 className="text-xs sm:text-sm font-extrabold gp-text-primary">
                  {item.titulo}
                </h3>
                <p className="text-xs gp-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProfilesShowcaseSection;
