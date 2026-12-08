import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Shuffle,
  Users,
  School,
  Lock,
} from 'lucide-react';
import { Card, Botao, Badge } from '@/components/brand';
import { useApp } from '@/context/AppContext';
import {
  validateStudentNickname,
  SUGESTOES_APELIDOS_CRIATIVOS,
} from '@/utils/localPrivacyFilter';
import { STUDENT_AVATARS, StudentAvatar, getAvatarMeta } from './StudentAvatars';

export interface StudentAccessWizardProps {
  onVoltarPerfil: () => void;
}

export const StudentAccessWizard: React.FC<StudentAccessWizardProps> = ({
  onVoltarPerfil,
}) => {
  const navigate = useNavigate();
  const { turmas, alunoSessao, codigoEscolaPadrao, iniciarSessaoAluno } = useApp();

  const [etapa, setEtapa] = useState<1 | 2 | 3>(1);
  const [nick, setNick] = useState<string>(
    alunoSessao.autenticado ? alunoSessao.nick : ''
  );
  const [avatarId, setAvatarId] = useState<string>(
    alunoSessao.avatarId || STUDENT_AVATARS[0].id
  );
  const [turmaId, setTurmaId] = useState<string>(
    alunoSessao.turmaId || 'turma-9b'
  );
  const [codigoEscola, setCodigoEscola] = useState<string>(
    alunoSessao.codigoEscola || codigoEscolaPadrao
  );

  const validacaoNick = useMemo(() => validateStudentNickname(nick), [nick]);

  const turmasFundamental = useMemo(
    () => turmas.filter((t) => t.faixa === 'fundamental'),
    [turmas]
  );
  const turmasMedio = useMemo(
    () => turmas.filter((t) => t.faixa === 'medio'),
    [turmas]
  );

  const turmaSelecionada =
    turmas.find((t) => t.id === turmaId) || turmasFundamental[0] || turmas[0];

  const gerarApelidoAleatorio = () => {
    const candidatos = SUGESTOES_APELIDOS_CRIATIVOS.filter((s) => s !== nick);
    const sorteado =
      candidatos[Math.floor(Math.random() * candidatos.length)] || 'CyberFalcao99';
    setNick(sorteado);
  };

  const concluirAcesso = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validacaoNick.valido) {
      setEtapa(1);
      return;
    }
    iniciarSessaoAluno({
      nick: nick.trim(),
      avatarId,
      turmaId: turmaSelecionada.id,
      codigoEscola: codigoEscola.trim() || codigoEscolaPadrao,
    });
    navigate('/aluno');
  };

  const etapasInfo = [
    { numero: 1, titulo: 'Seu Nick' },
    { numero: 2, titulo: 'Seu Avatar' },
    { numero: 3, titulo: 'Sua Turma' },
  ] as const;

  return (
    <Card className="max-w-2xl mx-auto space-y-6 gp-step-enter">
      {/* Cabeçalho do Wizard */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#AF81E9]/20 pb-4">
        <button
          type="button"
          onClick={onVoltarPerfil}
          className="inline-flex items-center gap-1.5 text-xs font-bold gp-text-secondary hover:text-[#9847EE] dark:hover:text-[#3CC7E8] gp-transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar / Trocar perfil</span>
        </button>

        <Badge variant="sucesso" icon={<Lock className="w-3.5 h-3.5" />}>
          Zero Dados Pessoais • LGPD
        </Badge>
      </div>

      {/* Indicador de 3 Etapas */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          {etapasInfo.map((item) => {
            const ativa = etapa === item.numero;
            const concluida = etapa > item.numero;
            return (
              <button
                key={item.numero}
                type="button"
                onClick={() => {
                  if (item.numero === 1 || validacaoNick.valido) {
                    setEtapa(item.numero);
                  }
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold gp-transition ${
                  ativa
                    ? 'bg-[#9847EE] text-white shadow-sm'
                    : concluida
                    ? 'bg-[#3CC7E8]/20 text-[#0E7490] dark:text-[#3CC7E8]'
                    : 'gp-subtle-surface gp-text-secondary'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-extrabold">
                  {concluida ? '✓' : item.numero}
                </span>
                <span className="hidden sm:inline">{item.titulo}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ETAPA 1: Escolha seu Nick */}
      {etapa === 1 && (
        <div className="space-y-5 gp-step-enter">
          <div className="space-y-1.5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold gp-text-primary">
                1. Escolha seu Nick (Apelido)
              </h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3CC7E8]/15 text-[#0E7490] dark:text-[#3CC7E8] border border-[#3CC7E8]/35 text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                Privacidade ativa: não use seu nome real.
              </span>
            </div>
            <p className="text-xs sm:text-sm gp-text-secondary">
              Não pedimos nome completo, e-mail, data de nascimento ou telefone. Crie um codinome divertido para jogar!
            </p>
          </div>

          <div className="space-y-3 text-left">
            <label
              htmlFor="campo-nick-aluno"
              className="block text-xs font-extrabold uppercase tracking-wider gp-text-secondary"
            >
              Seu apelido de Guardião
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="campo-nick-aluno"
                type="text"
                value={nick}
                onChange={(e) => setNick(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && validacaoNick.valido) {
                    e.preventDefault();
                    setEtapa(2);
                  }
                }}
                placeholder="Ex.: CyberFalcao99 ou GuardiaoPixel"
                maxLength={24}
                autoFocus
                className={`flex-1 px-4 py-3 rounded-xl bg-white dark:bg-[#221432] border text-sm font-semibold gp-text-primary focus:outline-none gp-transition ${
                  nick.trim() === ''
                    ? 'border-[#D9CBE7] dark:border-[#AF81E9]/35 focus:border-[#9847EE]'
                    : validacaoNick.valido
                    ? 'border-emerald-500 focus:border-emerald-500'
                    : 'border-amber-500 focus:border-amber-500'
                }`}
              />
              <Botao
                type="button"
                variant="fantasma"
                size="md"
                iconLeft={<Shuffle className="w-4 h-4 text-[#9847EE]" />}
                onClick={gerarApelidoAleatorio}
              >
                Gerar nick
              </Botao>
            </div>

            {/* Feedback Educativo em Tempo Real */}
            {nick.trim().length > 0 && !validacaoNick.valido && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-amber-500/12 border border-amber-500/40 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-semibold gp-text-primary leading-relaxed">
                    {validacaoNick.mensagem}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider gp-text-secondary">
                    Sugestões seguras:
                  </span>
                  {validacaoNick.sugestoes.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setNick(sug)}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#2B1B3D] border border-[#9847EE]/40 text-xs font-bold text-[#9847EE] dark:text-[#3CC7E8] hover:bg-[#9847EE] hover:text-white gp-transition"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {validacaoNick.valido && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/35 flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Ótimo codinome! <strong>{nick.trim()}</strong> protege sua identidade real.
                </span>
              </div>
            )}

            {/* Pílulas rápidas para facilitar testes ao vivo */}
            {nick.trim().length === 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-bold gp-text-secondary flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#9847EE]" />
                  Ideias rápidas:
                </span>
                {['CyberFalcao99', 'GuardiaoPixel', 'LinceCiano07', 'NovaEscudo42'].map(
                  (sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setNick(sug)}
                      className="px-2.5 py-1 rounded-full gp-subtle-surface hover:bg-[#9847EE] hover:text-white text-xs font-bold gp-text-primary gp-transition"
                    >
                      {sug}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <Botao
              type="button"
              variant="primario"
              size="md"
              disabled={!validacaoNick.valido}
              iconRight={<ArrowRight className="w-4 h-4" />}
              onClick={() => setEtapa(2)}
            >
              Escolher Personagem
            </Botao>
          </div>
        </div>
      )}

      {/* ETAPA 2: Escolha seu Personagem (8 Avatares SVG) */}
      {etapa === 2 && (
        <div className="space-y-5 gp-step-enter">
          <div className="space-y-1 text-left">
            <h2 className="text-lg sm:text-xl font-extrabold gp-text-primary">
              2. Escolha seu Personagem (Avatar)
            </h2>
            <p className="text-xs sm:text-sm gp-text-secondary">
              Esse personagem vai representar <strong>{nick.trim()}</strong> no Laboratório e na Liga da sua turma.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STUDENT_AVATARS.map((av) => {
              const selecionado = avatarId === av.id;
              return (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => setAvatarId(av.id)}
                  aria-pressed={selecionado}
                  className={`relative p-3.5 rounded-2xl flex flex-col items-center gap-2 gp-transition border text-center ${
                    selecionado
                      ? 'bg-[#9847EE]/12 dark:bg-[#9847EE]/25 border-[#9847EE] ring-2 ring-[#3CC7E8] -translate-y-0.5'
                      : 'gp-subtle-surface border-transparent hover:border-[#AF81E9]'
                  }`}
                >
                  {selecionado && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#3CC7E8] text-[#3F2757] flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <StudentAvatar avatarId={av.id} size={56} className="rounded-2xl shadow-sm" />
                  <div>
                    <span className="block text-xs font-extrabold gp-text-primary leading-tight">
                      {av.nome}
                    </span>
                    <span className="text-[10px] font-semibold gp-text-secondary">
                      {av.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <Botao
              type="button"
              variant="fantasma"
              size="sm"
              iconLeft={<ArrowLeft className="w-4 h-4" />}
              onClick={() => setEtapa(1)}
            >
              Voltar
            </Botao>
            <Botao
              type="button"
              variant="primario"
              size="md"
              iconRight={<ArrowRight className="w-4 h-4" />}
              onClick={() => setEtapa(3)}
            >
              Selecionar Turma
            </Botao>
          </div>
        </div>
      )}

      {/* ETAPA 3: Selecione sua Turma + Código da Escola */}
      {etapa === 3 && (
        <form onSubmit={concluirAcesso} className="space-y-5 gp-step-enter text-left">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold gp-text-primary">
              3. Selecione sua Turma
            </h2>
            <p className="text-xs sm:text-sm gp-text-secondary">
              As trilhas e desafios se adaptam automaticamente à faixa etária da sua turma, e todo XP ganho soma pontos para a <strong>Liga de Turmas</strong>!
            </p>
          </div>

          {/* Grupo Ensino Fundamental */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9847EE] dark:text-[#3CC7E8]">
              <Users className="w-4 h-4" />
              <span>Ensino Fundamental</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {turmasFundamental.map((t) => {
                const selecionada = turmaSelecionada.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTurmaId(t.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-left border gp-transition ${
                      selecionada
                        ? 'bg-[#9847EE] text-white border-[#9847EE] shadow-sm'
                        : 'gp-subtle-surface border-transparent hover:border-[#AF81E9] gp-text-primary'
                    }`}
                  >
                    <span className="block text-sm font-extrabold">{t.nomeCurto}</span>
                    <span
                      className={`text-[11px] ${
                        selecionada ? 'text-[#D9CBE7]' : 'gp-text-secondary'
                      }`}
                    >
                      {t.xpTurma.toLocaleString('pt-BR')} XP na Liga
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grupo Ensino Médio */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1AA3C4] dark:text-[#3CC7E8]">
              <School className="w-4 h-4" />
              <span>Ensino Médio</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {turmasMedio.map((t) => {
                const selecionada = turmaSelecionada.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTurmaId(t.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-left border gp-transition ${
                      selecionada
                        ? 'bg-[#3F2757] text-white border-[#3CC7E8] ring-1 ring-[#3CC7E8] shadow-sm'
                        : 'gp-subtle-surface border-transparent hover:border-[#3CC7E8] gp-text-primary'
                    }`}
                  >
                    <span className="block text-sm font-extrabold">{t.nomeCurto}</span>
                    <span
                      className={`text-[11px] ${
                        selecionada ? 'text-[#D9CBE7]' : 'gp-text-secondary'
                      }`}
                    >
                      {t.xpTurma.toLocaleString('pt-BR')} XP na Liga
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Código da Escola (opcional, pré-preenchido) */}
          <div className="p-3.5 rounded-xl gp-subtle-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <label
                htmlFor="campo-codigo-escola"
                className="block text-xs font-extrabold gp-text-primary"
              >
                Código da Escola (opcional)
              </label>
              <span className="text-[11px] gp-text-secondary">
                Pré-preenchido para demonstração rápida.
              </span>
            </div>
            <input
              id="campo-codigo-escola"
              type="text"
              value={codigoEscola}
              onChange={(e) => setCodigoEscola(e.target.value.toUpperCase())}
              className="sm:w-52 px-3 py-2 rounded-lg bg-white dark:bg-[#221432] border border-[#AF81E9]/35 text-xs font-extrabold tracking-wider gp-text-primary focus:outline-none focus:border-[#9847EE]"
            />
          </div>

          {/* Resumo do Perfil Anônimo */}
          <div className="p-3.5 rounded-xl bg-[#3F2757] text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <StudentAvatar avatarId={avatarId} size={44} className="rounded-xl" />
              <div>
                <div className="text-sm font-extrabold flex items-center gap-2">
                  <span>{nick.trim()}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3CC7E8]/20 text-[#3CC7E8] font-bold">
                    {turmaSelecionada.nomeCurto}
                  </span>
                </div>
                <span className="text-xs text-[#D9CBE7]">
                  {getAvatarMeta(avatarId).nome} • Trilhas:{' '}
                  {turmaSelecionada.faixa === 'fundamental'
                    ? 'Ensino Fundamental'
                    : 'Ensino Médio'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Botao
              type="button"
              variant="fantasma"
              size="sm"
              iconLeft={<ArrowLeft className="w-4 h-4" />}
              onClick={() => setEtapa(2)}
            >
              Voltar
            </Botao>
            <Botao
              type="submit"
              variant="primario"
              size="md"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Entrar como Aluno
            </Botao>
          </div>
        </form>
      )}
    </Card>
  );
};

export default StudentAccessWizard;
