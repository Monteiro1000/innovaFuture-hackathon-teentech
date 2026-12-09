import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Zap,
  Trophy,
  ShieldCheck,
  Compass,
  FlaskConical,
  ArrowLeftRight,
} from 'lucide-react';
import { BannerGP, Card } from '@/components/brand';
import { PromptLab } from '@/components/student/PromptLab';
import { RiskSimulator } from '@/components/student/RiskSimulator';
import { LiteracyTracks } from '@/components/student/LiteracyTracks';
import { ClassLeagueBoard } from '@/components/student/ClassLeagueBoard';
import { StudentAvatar, getAvatarMeta } from '@/components/auth/StudentAvatars';
import { ATIVIDADES_LABORATORIO } from '@/lib/auditorRules';
import { useApp } from '@/context/AppContext';

export const StudentDashboardPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    alunoSessao,
    turmaDoAluno,
    xp,
    nivelCalculado,
    posicaoTurmaNaLiga,
    faixaEtaria,
  } = useApp();

  const abaUrl = searchParams.get('aba');

  const [abaAtiva, setAbaAtiva] = useState<
    'laboratorio' | 'trilhas' | 'simulador' | 'liga'
  >(
    abaUrl === 'trilhas'
      ? 'trilhas'
      : abaUrl === 'simulador'
      ? 'simulador'
      : abaUrl === 'liga'
      ? 'liga'
      : 'laboratorio'
  );

  const [atividadeId, setAtividadeId] = useState<string>(
    ATIVIDADES_LABORATORIO[0].id
  );
  const [cenarioSelecionadoIdx, setCenarioSelecionadoIdx] = useState<number>(0);

  useEffect(() => {
    const param = searchParams.get('aba');
    if (param === 'trilhas' || param === 'simulador' || param === 'liga') {
      setAbaAtiva(param);
    } else {
      setAbaAtiva('laboratorio');
    }
  }, [searchParams]);

  const mudarAba = (
    nova: 'laboratorio' | 'trilhas' | 'simulador' | 'liga',
    cenarioIdx?: number
  ) => {
    if (typeof cenarioIdx === 'number') {
      setCenarioSelecionadoIdx(cenarioIdx);
    }
    setAbaAtiva(nova);
    if (nova === 'laboratorio') {
      setSearchParams({});
    } else {
      setSearchParams({ aba: nova });
    }
  };

  const atividadeAtual =
    ATIVIDADES_LABORATORIO.find((a) => a.id === atividadeId) ||
    ATIVIDADES_LABORATORIO[0];

  const tituloCurtoBanner =
    atividadeAtual.id === 'ciclo-da-agua'
      ? 'Ciclo da Água'
      : atividadeAtual.id === 'ecossistemas-brasileiros'
      ? 'Biomas Brasileiros'
      : 'Redação & Ética Digital';

  const avatarMeta = getAvatarMeta(alunoSessao.avatarId);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* HEADER DO ALUNO: Avatar, Nick, Turma, XP atual e Posição na Liga */}
      <Card
        padding="sm"
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-[#9847EE]/30"
      >
        <div className="flex items-center gap-3.5">
          <StudentAvatar
            avatarId={alunoSessao.avatarId}
            size={54}
            className="rounded-2xl shadow-sm ring-2 ring-[#3CC7E8]/60"
          />
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold gp-text-primary leading-tight">
                {alunoSessao.nick}
              </h2>
              <span className="text-xs font-extrabold text-[#8334DA] dark:text-[#3CC7E8] border-l-2 border-[#9847EE] dark:border-[#3CC7E8] pl-2">
                {turmaDoAluno.nomeCurto}
              </span>
              <span className="text-xs font-semibold gp-text-secondary">
                • {faixaEtaria === 'fundamental' ? 'Ensino Fundamental' : 'Ensino Médio'}
              </span>
            </div>
            <p className="text-xs gp-text-secondary flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>
                {avatarMeta.nome} • Sessão anônima ativa (Zero dados pessoais)
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
          {/* XP Atual */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl gp-subtle-surface">
            <Zap className="w-4 h-4 text-[#9847EE]" />
            <div>
              <span className="block text-xs font-extrabold gp-text-primary leading-none">
                {xp} XP
              </span>
              <span className="text-[10px] font-semibold gp-text-secondary">
                Nível {nivelCalculado}
              </span>
            </div>
          </div>

          {/* Posição da Turma na Liga */}
          <button
            type="button"
            onClick={() => mudarAba('liga')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#3F2757] text-white hover:bg-[#523370] gp-transition"
          >
            <Trophy className="w-4 h-4 text-[#3CC7E8]" />
            <div className="text-left">
              <span className="block text-xs font-extrabold leading-none">
                {posicaoTurmaNaLiga}º na Liga
              </span>
              <span className="text-[10px] text-[#D9CBE7]">
                {turmaDoAluno.xpTurma.toLocaleString('pt-BR')} XP da turma
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/entrar')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl gp-subtle-surface hover:border-[#9847EE] border border-transparent text-xs font-bold gp-text-secondary hover:gp-text-primary gp-transition"
            title="Alterar apelido, avatar, turma ou trocar perfil"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Trocar Perfil</span>
          </button>
        </div>
      </Card>

      {/* Navegação Rápida das 3 Áreas do Aluno */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => mudarAba('laboratorio')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold gp-transition ${
            abaAtiva === 'laboratorio'
              ? 'bg-[#9847EE] text-white shadow-sm'
              : 'gp-card-surface gp-text-secondary hover:gp-text-primary'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Laboratório de Prompts</span>
        </button>

        <button
          type="button"
          onClick={() => mudarAba('trilhas')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold gp-transition ${
            abaAtiva === 'trilhas' || abaAtiva === 'simulador'
              ? 'bg-[#9847EE] text-white shadow-sm'
              : 'gp-card-surface gp-text-secondary hover:gp-text-primary'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Trilhas & Cenários de Risco</span>
        </button>

        <button
          type="button"
          onClick={() => mudarAba('liga')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold gp-transition ${
            abaAtiva === 'liga'
              ? 'bg-[#9847EE] text-white shadow-sm'
              : 'gp-card-surface gp-text-secondary hover:gp-text-primary'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Liga de Turmas</span>
        </button>
      </div>

      {/* Banner Contextual */}
      {abaAtiva === 'laboratorio' && (
        <BannerGP
          compact
          destaque="Laboratório de Prompts"
          titulo={tituloCurtoBanner}
          subtitulo="Teste seus prompts com o filtro local Privacy by Design em tempo real e ganhe +25 XP para sua turma."
        />
      )}

      {(abaAtiva === 'trilhas' || abaAtiva === 'simulador') && (
        <BannerGP
          compact
          destaque="Trilhas & Cenários"
          titulo={`Missões de ${
            faixaEtaria === 'fundamental' ? 'Ensino Fundamental' : 'Ensino Médio'
          }`}
          subtitulo="Vazamento de Dados, Deepfakes, Verificação de Fontes/Desinformação e Cyberbullying."
        />
      )}

      {abaAtiva === 'liga' && (
        <BannerGP
          compact
          destaque="Liga de Turmas"
          titulo="Placar Colaborativo da Escola"
          subtitulo="Cada prompt seguro e missão concluída soma XP coletivo para a sua turma — sem exposição individual."
        />
      )}

      {/* Conteúdo Principal */}
      {abaAtiva === 'laboratorio' && (
        <PromptLab
          atividadeSelecionadaId={atividadeId}
          onSelectAtividade={setAtividadeId}
          onIrParaTrilhas={() => mudarAba('trilhas')}
        />
      )}

      {abaAtiva === 'trilhas' && (
        <div className="space-y-8">
          <LiteracyTracks
            onIrParaAba={(dest, idx) => mudarAba(dest, idx)}
          />
          <RiskSimulator initialScenarioIndex={cenarioSelecionadoIdx} />
        </div>
      )}

      {abaAtiva === 'simulador' && (
        <RiskSimulator initialScenarioIndex={cenarioSelecionadoIdx} />
      )}

      {abaAtiva === 'liga' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <ClassLeagueBoard />
          </div>
          <div className="lg:col-span-4 space-y-4">
            <Card variant="escuro" className="space-y-3">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3CC7E8]">
                SUA CONTRIBUIÇÃO NA LIGA
              </span>
              <div className="text-2xl font-extrabold text-white">
                {turmaDoAluno.nomeCurto} • {posicaoTurmaNaLiga}º lugar
              </div>
              <p className="text-xs text-[#D9CBE7] leading-relaxed">
                Você já contribuiu com <strong className="text-white">{xp} XP</strong> usando apenas seu codinome <strong className="text-[#3CC7E8]">{alunoSessao.nick}</strong>. Continue purificando prompts no Laboratório e completando os 4 cenários de risco!
              </p>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboardPage;
