import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  Trophy,
  TrendingUp,
  FileText,
  Printer,
  Download,
  Plus,
  UserPlus,
  CheckCircle2,
  CreditCard,
  X,
  ArrowLeftRight,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  BannerGP,
  Card,
  Botao,
  Badge,
  BarraProgresso,
  LogoGuardianPrompt,
} from '@/components/brand';
import { useApp, FaixaEtaria } from '@/context/AppContext';

export const DirectorPanelPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    turmas,
    professores,
    turmaDoAluno,
    direcaoSessao,
    totalAlunosEscola,
    capacidadePlanoEscola,
    codigoEscolaPadrao,
    nomeEscola,
    rankingLigaTurmas,
    criarTurma,
    cadastrarProfessor,
  } = useApp();

  const [filtroSegmento, setFiltroSegmento] = useState<'todas' | FaixaEtaria>('todas');
  const [abaGestao, setAbaGestao] = useState<'turma' | 'professor' | null>(null);
  const [modalRelatorioAberto, setModalRelatorioAberto] = useState(false);

  // Form nova turma
  const [nomeNovaTurma, setNomeNovaTurma] = useState('');
  const [faixaNovaTurma, setFaixaNovaTurma] = useState<FaixaEtaria>('fundamental');
  const [profNovaTurma, setProfNovaTurma] = useState(
    professores[0]?.nome || 'Prof.ª Beatriz Alencar'
  );

  // Form novo professor
  const [nomeNovoProf, setNomeNovoProf] = useState('');
  const [emailNovoProf, setEmailNovoProf] = useState('');
  const [disciplinaNovoProf, setDisciplinaNovoProf] = useState('');
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

  const turmasFiltradas = useMemo(() => {
    if (filtroSegmento === 'todas') return turmas;
    return turmas.filter((t) => t.faixa === filtroSegmento);
  }, [turmas, filtroSegmento]);

  // KPIs calculados dinamicamente em tempo real
  const indiceGeralLetramento = useMemo(() => {
    if (turmas.length === 0) return 0;
    const soma = turmas.reduce((acc, t) => acc + t.placarSegurancaMedio, 0);
    return Math.round(soma / turmas.length);
  }, [turmas]);

  const mediaBnccEscola = useMemo(() => {
    if (turmas.length === 0) return 0;
    const soma = turmas.reduce((acc, t) => acc + t.aderenciaBnccPct, 0);
    return Math.round(soma / turmas.length);
  }, [turmas]);

  const mediaPnedEscola = useMemo(() => {
    if (turmas.length === 0) return 0;
    const soma = turmas.reduce((acc, t) => acc + t.aderenciaPnedPct, 0);
    return Math.round(soma / turmas.length);
  }, [turmas]);

  const totalBloqueiosLocais = useMemo(
    () => turmas.reduce((acc, t) => acc + t.dadosSensiveisProtegidos, 0),
    [turmas]
  );

  const totalXPEscola = useMemo(
    () => turmas.reduce((acc, t) => acc + t.xpTurma, 0),
    [turmas]
  );

  const ocupacaoPlanoPct = Math.min(
    100,
    Math.round((totalAlunosEscola / capacidadePlanoEscola) * 100)
  );

  const mostrarFeedback = (msg: string) => {
    setMensagemSucesso(msg);
    setTimeout(() => setMensagemSucesso(null), 4000);
  };

  const handleCadastrarTurma = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeNovaTurma.trim()) return;
    const criada = criarTurma({
      nome: nomeNovaTurma.trim(),
      serie:
        faixaNovaTurma === 'fundamental'
          ? 'Ensino Fundamental'
          : 'Ensino Médio',
      faixa: faixaNovaTurma,
      professorResponsavel: profNovaTurma,
      modulosAtribuidos: ['Vazamento de Dados', 'Deepfakes', 'Verificação de Fontes'],
    });
    setNomeNovaTurma('');
    setAbaGestao(null);
    mostrarFeedback(
      `Turma "${criada.nomeCurto}" cadastrada com código ${criada.codigoConvite} sob responsabilidade de ${criada.professorResponsavel}.`
    );
  };

  const handleCadastrarProfessor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeNovoProf.trim() || !emailNovoProf.trim()) return;
    const novo = cadastrarProfessor({
      nome: nomeNovoProf,
      email: emailNovoProf,
      disciplina: disciplinaNovoProf || 'Cultura Digital',
    });
    setProfNovaTurma(novo.nome);
    setNomeNovoProf('');
    setEmailNovoProf('');
    setDisciplinaNovoProf('');
    setAbaGestao(null);
    mostrarFeedback(`Docente ${novo.nome} cadastrado(a) com acesso institucional.`);
  };

  const baixarRelatorioTxt = () => {
    const linhas = [
      'GUARDIAN PROMPT — RELATÓRIO DE CONFORMIDADE INSTITUCIONAL (LGPD & BNCC)',
      `Instituição: ${nomeEscola} (${codigoEscolaPadrao})`,
      `Emitido por: ${direcaoSessao.nome} em ${new Date().toLocaleDateString('pt-BR')}`,
      '--------------------------------------------------------------------',
      `Alunos ativos no plano: ${totalAlunosEscola} / ${capacidadePlanoEscola} (${ocupacaoPlanoPct}%)`,
      `Índice Geral de Letramento Digital: ${indiceGeralLetramento}%`,
      `Taxa de Proteção Local (Privacy by Design): 100% (${totalBloqueiosLocais} dados sensíveis bloqueados antes da nuvem)`,
      `Aderência Média BNCC Computação: ${mediaBnccEscola}%`,
      `Aderência Média Lei nº 14.533/2023 (PNED): ${mediaPnedEscola}%`,
      `XP Total Acumulado na Liga de Turmas: ${totalXPEscola.toLocaleString('pt-BR')} XP`,
      '--------------------------------------------------------------------',
      'CONSOLIDADO POR TURMA (100% ANÔNIMO — SEM DADOS PESSOAIS DE ALUNOS):',
      ...turmas.map(
        (t) =>
          `- ${t.nomeCurto} | ${t.professorResponsavel} | ${t.totalAlunosAnonimos} alunos | Trilhas: ${t.modulosConcluidosPct}% | Liga: ${t.xpTurma} XP | BNCC: ${t.aderenciaBnccPct}%`
      ),
    ].join('\n');

    try {
      const blob = new Blob([linhas], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relatorio-conformidade-lgpd-bncc-${codigoEscolaPadrao.toLowerCase()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Banner Executivo */}
      <BannerGP
        compact
        tag={`Painel da Direção Escolar • ${nomeEscola}`}
        destaque="Direção Escolar"
        titulo="Governança, Conformidade LGPD & BNCC"
        subtitulo="Visão consolidada da instituição, capacidade do plano, engajamento na Liga de XP e relatórios prontos para auditoria."
      >
        <Botao
          variant="secundario"
          size="sm"
          iconLeft={<FileText className="w-4 h-4" />}
          onClick={() => setModalRelatorioAberto(true)}
        >
          Gerar Relatório de Conformidade (LGPD & BNCC)
        </Botao>
        <Botao
          variant="primario"
          size="sm"
          iconLeft={<Plus className="w-4 h-4" />}
          onClick={() => setAbaGestao(abaGestao === 'turma' ? null : 'turma')}
        >
          Gerenciar Turmas & Professores
        </Botao>
        <button
          type="button"
          onClick={() => navigate('/entrar')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold gp-transition"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 text-[#3CC7E8]" />
          <span>Trocar Perfil</span>
        </button>
      </BannerGP>

      {mensagemSucesso && (
        <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-4 py-3 text-xs sm:text-sm font-semibold gp-text-primary flex items-center gap-2 gp-step-enter">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{mensagemSucesso}</span>
        </div>
      )}

      {/* Barra Ciano LGPD */}
      <div className="rounded-xl bg-[#A5EBFA] dark:bg-[#3CC7E8]/20 border border-[#3CC7E8]/60 px-5 py-3.5 text-xs font-bold text-[#3F2757] dark:text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            Conformidade Ativa: LGPD (Lei nº 13.709/2018 • Art. 14), BNCC Computação e Lei nº 14.533/2023 (PNED).
          </span>
        </div>
        <span className="font-extrabold">
          • 0 dados pessoais armazenados na nuvem
        </span>
      </div>

      {/* 4 KPIs Executivos da Instituição */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Alunos ativos vs capacidade do plano */}
        <Card className="space-y-2.5">
          <div className="flex items-center justify-between">
            <Users className="w-5 h-5 text-[#9847EE]" />
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full gp-subtle-surface gp-text-secondary">
              {ocupacaoPlanoPct}% do plano
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {totalAlunosEscola}{' '}
            <span className="text-base font-bold gp-text-secondary">
              / {capacidadePlanoEscola}
            </span>
          </div>
          <p className="text-xs gp-text-secondary">alunos ativos cadastrados</p>
          <div className="w-full h-1.5 rounded-full bg-[#D9CBE7]/55 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#9847EE] gp-transition"
              style={{ width: `${ocupacaoPlanoPct}%` }}
            />
          </div>
        </Card>

        {/* KPI 2: Índice Geral de Letramento Digital */}
        <Card className="space-y-2.5">
          <div className="flex items-center justify-between">
            <TrendingUp className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />
            <Badge variant="sucesso">+14% ciclo</Badge>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {indiceGeralLetramento}%
          </div>
          <p className="text-xs gp-text-secondary">
            Índice Geral de Letramento Digital
          </p>
        </Card>

        {/* KPI 3: Taxa de Proteção Local */}
        <Card className="space-y-2.5 border-[#3CC7E8]/50">
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <Badge variant="ciano">LGPD</Badge>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            100%
          </div>
          <p className="text-xs gp-text-secondary leading-snug">
            dos dados sensíveis bloqueados antes da nuvem ({totalBloqueiosLocais} bloqueios)
          </p>
        </Card>

        {/* KPI 4: Turmas engajadas na Liga de XP */}
        <Card className="space-y-2.5">
          <div className="flex items-center justify-between">
            <Trophy className="w-5 h-5 text-[#9847EE]" />
            <span className="text-[11px] font-bold text-[#9847EE] dark:text-[#3CC7E8]">
              {totalXPEscola.toLocaleString('pt-BR')} XP
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {turmas.length} / {turmas.length}
          </div>
          <p className="text-xs gp-text-secondary">
            turmas engajadas na Liga de XP
          </p>
        </Card>
      </div>

      {/* Painel Expansível de Cadastro Rápido (Turma / Professor) */}
      {abaGestao !== null && (
        <Card className="space-y-5 gp-step-enter border-[#9847EE]/40">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#AF81E9]/20 pb-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAbaGestao('turma')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold gp-transition inline-flex items-center gap-1.5 ${
                  abaGestao === 'turma'
                    ? 'bg-[#9847EE] text-white'
                    : 'gp-subtle-surface gp-text-secondary'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                Cadastrar Turma
              </button>
              <button
                type="button"
                onClick={() => setAbaGestao('professor')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold gp-transition inline-flex items-center gap-1.5 ${
                  abaGestao === 'professor'
                    ? 'bg-[#9847EE] text-white'
                    : 'gp-subtle-surface gp-text-secondary'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Cadastrar Professor
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAbaGestao(null)}
              className="p-1.5 rounded-lg gp-subtle-surface gp-text-secondary hover:gp-text-primary"
              aria-label="Fechar painel de gestão"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {abaGestao === 'turma' ? (
            <form
              onSubmit={handleCadastrarTurma}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
            >
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold gp-text-secondary mb-1">
                  Nome da turma
                </label>
                <input
                  type="text"
                  value={nomeNovaTurma}
                  onChange={(e) => setNomeNovaTurma(e.target.value)}
                  placeholder="Ex.: 7º Ano B"
                  className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                  required
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold gp-text-secondary mb-1">
                  Segmento
                </label>
                <select
                  value={faixaNovaTurma}
                  onChange={(e) => setFaixaNovaTurma(e.target.value as FaixaEtaria)}
                  className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                >
                  <option value="fundamental">Ensino Fundamental</option>
                  <option value="medio">Ensino Médio</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold gp-text-secondary mb-1">
                  Professor responsável
                </label>
                <select
                  value={profNovaTurma}
                  onChange={(e) => setProfNovaTurma(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                >
                  {professores.map((p) => (
                    <option key={p.id} value={p.nome}>
                      {p.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <Botao type="submit" variant="primario" size="sm" fullWidth>
                  Salvar
                </Botao>
              </div>
            </form>
          ) : (
            <form
              onSubmit={handleCadastrarProfessor}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
            >
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold gp-text-secondary mb-1">
                  Nome do docente
                </label>
                <input
                  type="text"
                  value={nomeNovoProf}
                  onChange={(e) => setNomeNovoProf(e.target.value)}
                  placeholder="Ex.: Prof. Lucas Andrade"
                  className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                  required
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold gp-text-secondary mb-1">
                  E-mail institucional
                </label>
                <input
                  type="email"
                  value={emailNovoProf}
                  onChange={(e) => setEmailNovoProf(e.target.value)}
                  placeholder="lucas.andrade@escolademo.edu.br"
                  className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold gp-text-secondary mb-1">
                  Área
                </label>
                <input
                  type="text"
                  value={disciplinaNovoProf}
                  onChange={(e) => setDisciplinaNovoProf(e.target.value)}
                  placeholder="História"
                  className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                />
              </div>
              <div className="sm:col-span-2">
                <Botao type="submit" variant="primario" size="sm" fullWidth>
                  Adicionar
                </Botao>
              </div>
            </form>
          )}
        </Card>
      )}

      {/* VISÃO CONSOLIDADA POR TURMA E PROFESSOR */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold gp-text-primary">
              Visão Consolidada por Turma e Professor
            </h2>
            <p className="text-xs gp-text-secondary">
              Comparativo em tempo real de progresso nas trilhas, pontuação na Liga e aderência curricular (BNCC / Lei nº 14.533/2023).
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full gp-subtle-surface">
            {(
              [
                { id: 'todas', label: 'Todas' },
                { id: 'fundamental', label: 'Fundamental' },
                { id: 'medio', label: 'Ensino Médio' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFiltroSegmento(opt.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold gp-transition ${
                  filtroSegmento === opt.id
                    ? 'bg-[#9847EE] text-white'
                    : 'gp-text-secondary hover:gp-text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-[#AF81E9]/25 text-[11px] font-extrabold uppercase tracking-wider gp-text-secondary">
                <th className="py-3 pr-3">Turma</th>
                <th className="py-3 px-3">Professor(a)</th>
                <th className="py-3 px-3 text-center">Alunos</th>
                <th className="py-3 px-3">Progresso Trilhas</th>
                <th className="py-3 px-3 text-right">Liga de XP</th>
                <th className="py-3 pl-3 text-right">BNCC / Lei 14.533</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#AF81E9]/15 text-xs sm:text-sm">
              {turmasFiltradas.map((turma) => {
                const isTurmaDemo = turma.id === turmaDoAluno.id;
                const posLiga =
                  rankingLigaTurmas.findIndex((t) => t.id === turma.id) + 1;
                return (
                  <tr
                    key={turma.id}
                    className={`gp-transition ${
                      isTurmaDemo
                        ? 'bg-[#9847EE]/8 dark:bg-[#9847EE]/20'
                        : 'hover:bg-[#F3EDF9]/60 dark:hover:bg-white/5'
                    }`}
                  >
                    <td className="py-3.5 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold gp-text-primary">
                          {turma.nomeCurto}
                        </span>
                        {isTurmaDemo && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#3CC7E8]/20 text-[#0E7490] dark:text-[#3CC7E8] text-[10px] font-extrabold">
                            <Sparkles className="w-2.5 h-2.5" />
                            Demo ativa
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] gp-text-secondary block">
                        {turma.faixa === 'fundamental'
                          ? 'Ensino Fundamental'
                          : 'Ensino Médio'}{' '}
                        • {turma.codigoConvite}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-semibold gp-text-primary">
                      {turma.professorResponsavel}
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold gp-text-primary">
                      {turma.totalAlunosAnonimos}
                    </td>
                    <td className="py-3.5 px-3 w-44">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-[#D9CBE7]/60 dark:bg-white/15 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#3CC7E8]"
                            style={{ width: `${turma.modulosConcluidosPct}%` }}
                          />
                        </div>
                        <span className="text-xs font-extrabold gp-text-primary w-9 text-right">
                          {turma.modulosConcluidosPct}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <span className="font-extrabold text-[#9847EE] dark:text-[#3CC7E8] block">
                        {turma.xpTurma.toLocaleString('pt-BR')} XP
                      </span>
                      <span className="text-[11px] gp-text-secondary">
                        {posLiga}º na Liga
                      </span>
                    </td>
                    <td className="py-3.5 pl-3 text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-extrabold">
                        BNCC {turma.aderenciaBnccPct}% • PNED {turma.aderenciaPnedPct}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Linha Inferior: Status da Assinatura + Corpo Docente & Ações */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Status da Assinatura da Escola */}
        <Card variant="escuro" className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#3CC7E8]">
                <CreditCard className="w-4 h-4" />
                Assinatura Institucional
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-bold">
                Ativa
              </span>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-white">
                Plano Escola Pro
              </h3>
              <p className="text-xs text-[#D9CBE7] mt-1">
                Código da escola:{' '}
                <strong className="text-[#3CC7E8]">{codigoEscolaPadrao}</strong> • Até{' '}
                {capacidadePlanoEscola} alunos anônimos simultâneos.
              </p>
            </div>

            <BarraProgresso
              valor={totalAlunosEscola}
              maximo={capacidadePlanoEscola}
              tipo="xp"
              tone="escuro"
              label="Licenças em uso"
              sublabel={`${capacidadePlanoEscola - totalAlunosEscola} vagas disponíveis no ciclo letivo 2026`}
            />
          </div>

          <div className="pt-2 flex flex-wrap gap-2">
            <Botao
              variant="secundario"
              size="sm"
              iconLeft={<FileText className="w-4 h-4" />}
              onClick={() => setModalRelatorioAberto(true)}
            >
              Relatório LGPD & BNCC
            </Botao>
          </div>
        </Card>

        {/* Gestão de Professores */}
        <Card className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold gp-text-primary">
                Equipe Docente Vinculada ({professores.length})
              </h3>
              <p className="text-xs gp-text-secondary">
                Professores com acesso ao painel anônimo de turmas.
              </p>
            </div>
            <Botao
              variant="fantasma"
              size="sm"
              iconLeft={<UserPlus className="w-4 h-4 text-[#9847EE]" />}
              onClick={() => setAbaGestao('professor')}
            >
              Novo docente
            </Botao>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {professores.slice(0, 6).map((prof) => (
              <div
                key={prof.id}
                className="p-3 rounded-xl gp-subtle-surface flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="block text-xs sm:text-sm font-extrabold gp-text-primary truncate">
                    {prof.nome}
                  </span>
                  <span className="block text-[11px] gp-text-secondary truncate">
                    {prof.disciplina} • {prof.email}
                  </span>
                </div>
                <Badge variant="sucesso">{prof.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* MODAL DE PREVIEW IMPRIMÍVEL / PDF: RELATÓRIO DE CONFORMIDADE (LGPD & BNCC) */}
      {modalRelatorioAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3F2757]/75 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-relatorio-conformidade"
        >
          <div className="gp-print-area bg-white dark:bg-[#2B1B3D] text-[#3F2757] dark:text-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#AF81E9]/40 shadow-2xl p-6 sm:p-8 space-y-6">
            {/* Cabeçalho do Relatório */}
            <div className="flex items-start justify-between gap-4 border-b border-[#AF81E9]/30 pb-4">
              <div className="space-y-2">
                <LogoGuardianPrompt variant="horizontal" tone="escuro" size={32} className="dark:hidden" />
                <LogoGuardianPrompt variant="horizontal" tone="claro" size={32} className="hidden dark:inline-flex" />
                <h2
                  id="titulo-relatorio-conformidade"
                  className="text-lg sm:text-xl font-extrabold"
                >
                  Relatório Executivo de Conformidade (LGPD & BNCC)
                </h2>
                <p className="text-xs gp-text-secondary">
                  {nomeEscola} • Código {codigoEscolaPadrao} • Emitido em{' '}
                  {new Date().toLocaleDateString('pt-BR')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalRelatorioAberto(false)}
                aria-label="Fechar pré-visualização"
                className="no-print p-2 rounded-xl gp-subtle-surface gp-text-secondary hover:gp-text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selo de Declaração Legal */}
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/35 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-extrabold text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>Declaração de Arquitetura Privacy by Design</span>
              </div>
              <p className="gp-text-secondary leading-relaxed">
                A plataforma <strong>Guardian Prompt</strong> opera em conformidade integral com a{' '}
                <strong>LGPD (Lei nº 13.709/2018, Art. 14)</strong>, o{' '}
                <strong>ECA</strong>, o <strong>Marco Civil da Internet</strong> e a{' '}
                <strong>Política Nacional de Educação Digital (Lei nº 14.533/2023)</strong>. Estudantes acessam exclusivamente por apelidos não identificáveis e avatares, com <strong>100% de interceptação local</strong> de dados pessoais antes de qualquer tráfego em rede.
              </p>
            </div>

            {/* Resumo Numérico */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl gp-subtle-surface">
                <div className="text-xl font-extrabold">
                  {totalAlunosEscola}/{capacidadePlanoEscola}
                </div>
                <div className="text-[11px] gp-text-secondary">Alunos ativos</div>
              </div>
              <div className="p-3 rounded-xl gp-subtle-surface">
                <div className="text-xl font-extrabold">{indiceGeralLetramento}%</div>
                <div className="text-[11px] gp-text-secondary">Letramento geral</div>
              </div>
              <div className="p-3 rounded-xl gp-subtle-surface">
                <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  100%
                </div>
                <div className="text-[11px] gp-text-secondary">
                  Proteção local ({totalBloqueiosLocais})
                </div>
              </div>
              <div className="p-3 rounded-xl gp-subtle-surface">
                <div className="text-xl font-extrabold">
                  {mediaBnccEscola}% / {mediaPnedEscola}%
                </div>
                <div className="text-[11px] gp-text-secondary">BNCC / Lei 14.533</div>
              </div>
            </div>

            {/* Tabela Resumida do Relatório */}
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider gp-text-secondary">
                Indicadores Anonimizados por Turma ({turmas.length} turmas)
              </h3>
              <div className="overflow-x-auto border border-[#AF81E9]/25 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="gp-subtle-surface font-extrabold">
                    <tr>
                      <th className="p-2.5">Turma</th>
                      <th className="p-2.5">Professor(a)</th>
                      <th className="p-2.5 text-center">Alunos</th>
                      <th className="p-2.5 text-center">Trilhas</th>
                      <th className="p-2.5 text-right">Liga XP</th>
                      <th className="p-2.5 text-right">BNCC</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#AF81E9]/15">
                    {turmas.map((t) => (
                      <tr key={t.id}>
                        <td className="p-2.5 font-bold">{t.nomeCurto}</td>
                        <td className="p-2.5">{t.professorResponsavel}</td>
                        <td className="p-2.5 text-center">{t.totalAlunosAnonimos}</td>
                        <td className="p-2.5 text-center">{t.modulosConcluidosPct}%</td>
                        <td className="p-2.5 text-right font-bold">
                          {t.xpTurma.toLocaleString('pt-BR')} XP
                        </td>
                        <td className="p-2.5 text-right font-bold">
                          {t.aderenciaBnccPct}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ações de Impressão / Download */}
            <div className="no-print flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-[#AF81E9]/20">
              <Botao
                type="button"
                variant="fantasma"
                size="sm"
                iconLeft={<Download className="w-4 h-4" />}
                onClick={baixarRelatorioTxt}
              >
                Baixar resumo (.txt)
              </Botao>
              <Botao
                type="button"
                variant="primario"
                size="sm"
                iconLeft={<Printer className="w-4 h-4" />}
                onClick={() => window.print()}
              >
                Imprimir / Salvar em PDF
              </Botao>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DirectorPanelPage;
