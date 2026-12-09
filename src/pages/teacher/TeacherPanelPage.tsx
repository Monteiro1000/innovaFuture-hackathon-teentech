import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Plus,
  ShieldCheck,
  Download,
  BookOpen,
  CheckCircle2,
  Copy,
  Check,
  Radar,
  Scale,
  Trophy,
  ArrowLeftRight,
  Lock,
} from 'lucide-react';
import { BannerGP, Card, Botao, Badge, BarraProgresso } from '@/components/brand';
import { StudentAvatar } from '@/components/auth/StudentAvatars';
import { useApp, FaixaEtaria } from '@/context/AppContext';

export const TeacherPanelPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    turmas,
    turmaDoAluno,
    alunoSessao,
    professorSessao,
    codigoEscolaPadrao,
    criarTurma,
    rankingLigaTurmas,
  } = useApp();

  // Seleciona por padrão a turma do aluno da sessão para refletir alterações ao vivo na demo
  const [turmaAtivaId, setTurmaAtivaId] = useState<string>(
    turmaDoAluno?.id || turmas[0]?.id || ''
  );
  const [mostrarFormNovaTurma, setMostrarFormNovaTurma] = useState(false);
  const [nomeNovaTurma, setNomeNovaTurma] = useState('');
  const [faixaNovaTurma, setFaixaNovaTurma] = useState<FaixaEtaria>('fundamental');
  const [relatorioExportado, setRelatorioExportado] = useState(false);
  const [codigoCopiado, setCodigoCopiado] = useState(false);

  const turmaAtual =
    turmas.find((t) => t.id === turmaAtivaId) || turmas[0];

  const posicaoNaLiga =
    rankingLigaTurmas.findIndex((t) => t.id === turmaAtual.id) + 1;

  const handleCriarTurma = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeNovaTurma.trim()) return;
    const nova = criarTurma({
      nome: nomeNovaTurma.trim(),
      serie:
        faixaNovaTurma === 'fundamental'
          ? 'Ensino Fundamental'
          : 'Ensino Médio',
      faixa: faixaNovaTurma,
      professorResponsavel: professorSessao.nome,
      modulosAtribuidos: [
        'Vazamento de Dados',
        'Deepfakes',
        'Verificação de Fontes',
      ],
    });
    setTurmaAtivaId(nova.id);
    setNomeNovaTurma('');
    setMostrarFormNovaTurma(false);
  };

  const copiarCodigoTurma = () => {
    try {
      navigator.clipboard?.writeText(turmaAtual.codigoConvite);
    } catch {
      // ignore
    }
    setCodigoCopiado(true);
    setTimeout(() => setCodigoCopiado(false), 2500);
  };

  const exportarRelatorioAnonimo = () => {
    setRelatorioExportado(true);
    const conteudoRelatorio = [
      'GUARDIAN PROMPT — RELATÓRIO PEDAGÓGICO ANÔNIMO (100% LGPD)',
      `Docente: ${professorSessao.nome}`,
      `Turma: ${turmaAtual.nomeCurto} (${turmaAtual.serie})`,
      `Código da Turma: ${turmaAtual.codigoConvite} | Escola: ${codigoEscolaPadrao}`,
      `Alunos ativos (somente nicks/avatares): ${turmaAtual.totalAlunosAnonimos}`,
      `Taxa de prompts corrigidos pelo filtro local: ${turmaAtual.taxaPromptsCorrigidos}%`,
      `Nível médio de letramento digital: ${turmaAtual.placarSegurancaMedio}%`,
      `Pontuação na Liga de Turmas: ${turmaAtual.xpTurma} XP (${posicaoNaLiga}º lugar)`,
      `Aderência BNCC Computação: ${turmaAtual.aderenciaBnccPct}% | Lei nº 14.533/2023: ${turmaAtual.aderenciaPnedPct}%`,
      'Radar Pedagógico de Riscos (Agregado):',
      `- Tentativas de dados pessoais (PII): ${turmaAtual.radarRiscos.dadosPessoais}%`,
      `- Checagem de fontes / Desinformação: ${turmaAtual.radarRiscos.checagemFontes}%`,
      `- Reconhecimento de deepfakes: ${turmaAtual.radarRiscos.deepfakes}%`,
      `- Cyberbullying & convivência: ${turmaAtual.radarRiscos.cyberbullying}%`,
      `- Terceirização cognitiva / plágio: ${turmaAtual.radarRiscos.terceirizacao}%`,
    ].join('\n');

    try {
      const blob = new Blob([conteudoRelatorio], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `relatorio-professor-lgpd-${turmaAtual.codigoConvite.toLowerCase()}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // fallback
    }

    setTimeout(() => setRelatorioExportado(false), 4000);
  };

  // Normalização do Radar Pedagógico para 100%
  const r = turmaAtual.radarRiscos;
  const somaRadar = Math.max(
    1,
    r.dadosPessoais +
      r.checagemFontes +
      r.deepfakes +
      r.cyberbullying +
      r.terceirizacao
  );

  const itensRadar = [
    {
      id: 'dadosPessoais',
      titulo: 'Tentativas de envio de dados pessoais (PII)',
      pct: Math.round((r.dadosPessoais / somaRadar) * 100),
      cor: 'bg-[#9847EE]',
      recomendacao:
        'Reforce em sala a oficina de anonimização de prompts (CPF, nome, escola e endereço).',
    },
    {
      id: 'checagemFontes',
      titulo: 'Checagem de fontes / Desinformação',
      pct: Math.round((r.checagemFontes / somaRadar) * 100),
      cor: 'bg-[#3CC7E8]',
      recomendacao:
        'Proponha exercício de checagem cruzada em fontes primárias (IBGE, livros, universidades).',
    },
    {
      id: 'deepfakes',
      titulo: 'Reconhecimento de deepfakes',
      pct: Math.round((r.deepfakes / somaRadar) * 100),
      cor: 'bg-rose-500',
      recomendacao:
        'Realize uma aula prática analisando sinais visuais e sonoros de mídias sintéticas.',
    },
    {
      id: 'cyberbullying',
      titulo: 'Cyberbullying & respeito digital',
      pct: Math.round((r.cyberbullying / somaRadar) * 100),
      cor: 'bg-emerald-500',
      recomendacao:
        'Conduza roda de conversa sobre empatia digital, ECA e proteção de imagem.',
    },
    {
      id: 'terceirizacao',
      titulo: 'Terceirização cognitiva (pedidos de trabalho pronto)',
      pct: Math.round((r.terceirizacao / somaRadar) * 100),
      cor: 'bg-[#AF81E9]',
      recomendacao:
        'Pratique prompts que pedem roteiros e perguntas-guia em vez de respostas prontas.',
    },
  ].sort((a, b) => b.pct - a.pct);

  const principalRisco = itensRadar[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Banner do Educador */}
      <BannerGP
        compact
        tag={`Painel do Educador • ${professorSessao.nome}`}
        destaque="Painel do Professor"
        titulo={`${turmaAtual.nomeCurto} • ${turmaAtual.disciplina}`}
        subtitulo="Métricas 100% anônimas por turma, radar pedagógico de riscos e aderência à BNCC Computação e Lei nº 14.533/2023."
      >
        <Botao
          variant="secundario"
          size="sm"
          iconLeft={<Download className="w-4 h-4" />}
          onClick={exportarRelatorioAnonimo}
        >
          Exportar relatório anônimo
        </Botao>
        <Botao
          variant="primario"
          size="sm"
          iconLeft={<Plus className="w-4 h-4" />}
          onClick={() => setMostrarFormNovaTurma(!mostrarFormNovaTurma)}
        >
          Criar turma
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

      {relatorioExportado && (
        <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-4 py-3 text-xs font-semibold gp-text-primary flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Relatório pedagógico anônimo da turma {turmaAtual.nomeCurto} exportado com sucesso (LGPD).
          </span>
        </div>
      )}

      {/* Seletor de Turmas + Código de Entrada da Turma */}
      <Card padding="sm" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-extrabold uppercase tracking-wider gp-text-secondary">
            Selecione a turma ({turmas.length} turmas):
          </span>

          {/* Código de Entrada da Turma */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold gp-text-secondary">
              Código da turma:
            </span>
            <button
              type="button"
              onClick={copiarCodigoTurma}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#3F2757] text-white text-xs font-extrabold tracking-wider hover:bg-[#523370] gp-transition"
              title="Copiar código de entrada da turma"
            >
              <span>{turmaAtual.codigoConvite}</span>
              {codigoCopiado ? (
                <Check className="w-3.5 h-3.5 text-[#3CC7E8]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#D9CBE7]" />
              )}
            </button>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg gp-subtle-surface gp-text-secondary">
              Escola: {codigoEscolaPadrao}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {turmas.map((turma) => {
            const ativa = turmaAtual.id === turma.id;
            const isTurmaAluno = turma.id === turmaDoAluno.id;
            return (
              <button
                key={turma.id}
                type="button"
                onClick={() => setTurmaAtivaId(turma.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold gp-transition ${
                  ativa
                    ? 'bg-[#9847EE] text-white shadow-sm'
                    : 'gp-subtle-surface gp-text-secondary hover:gp-text-primary'
                }`}
              >
                <span>{turma.nomeCurto}</span>
                {isTurmaAluno && (
                  <span
                    className={`text-[10px] font-extrabold ${
                      ativa ? 'text-[#3CC7E8]' : 'text-[#8334DA] dark:text-[#3CC7E8]'
                    }`}
                  >
                    • ativa
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Formulário Criar Nova Turma */}
      {mostrarFormNovaTurma && (
        <Card className="space-y-4 gp-step-enter">
          <h2 className="text-sm font-extrabold gp-text-primary">
            Criar nova turma (código de entrada gerado automaticamente)
          </h2>
          <form
            onSubmit={handleCriarTurma}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-5">
              <label className="block text-xs font-bold gp-text-secondary mb-1">
                Nome da turma
              </label>
              <input
                type="text"
                value={nomeNovaTurma}
                onChange={(e) => setNomeNovaTurma(e.target.value)}
                placeholder="Ex.: 8º Ano B"
                className="w-full px-3.5 py-2 rounded-xl gp-subtle-surface border border-[#AF81E9]/30 gp-text-primary text-xs sm:text-sm focus:outline-none focus:border-[#9847EE]"
                required
              />
            </div>
            <div className="sm:col-span-4">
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
              <Botao type="submit" variant="primario" size="sm" fullWidth>
                Salvar turma
              </Botao>
            </div>
          </form>
        </Card>
      )}

      {/* Barra Ciano LGPD */}
      <div className="rounded-xl bg-[#A5EBFA] dark:bg-[#3CC7E8]/20 border border-[#3CC7E8]/60 px-5 py-3.5 text-xs font-bold text-[#3F2757] dark:text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            100% LGPD (Art. 14): Estudantes identificados apenas por apelido e avatar — nenhum dado pessoal ou conversa individual é exposta.
          </span>
        </div>
        <span className="font-extrabold">
          • {turmaAtual.dadosSensiveisProtegidos} dados sensíveis bloqueados localmente
        </span>
      </div>

      {/* 4 KPIs Anônimos da Turma */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="space-y-1.5">
          <Users className="w-5 h-5 text-[#9847EE]" />
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {turmaAtual.totalAlunosAnonimos}
          </div>
          <p className="text-xs gp-text-secondary">
            alunos ativos (nick/avatar)
          </p>
        </Card>

        <Card className="space-y-1.5">
          <ShieldCheck className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {turmaAtual.taxaPromptsCorrigidos}%
          </div>
          <p className="text-xs gp-text-secondary">
            prompts corrigidos pelo filtro local
          </p>
        </Card>

        <Card className="space-y-1.5">
          <BookOpen className="w-5 h-5 text-[#9847EE]" />
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {turmaAtual.placarSegurancaMedio}%
          </div>
          <p className="text-xs gp-text-secondary">
            nível médio de letramento
          </p>
        </Card>

        <Card className="space-y-1.5">
          <Trophy className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />
          <div className="text-2xl sm:text-3xl font-extrabold gp-text-primary">
            {turmaAtual.xpTurma.toLocaleString('pt-BR')} XP
          </div>
          <p className="text-xs gp-text-secondary">
            {posicaoNaLiga}º lugar na Liga de Turmas
          </p>
        </Card>
      </div>

      {/* Linha Principal: Radar Pedagógico de Riscos + Alunos Ativos (Nick/Avatar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Radar Pedagógico de Riscos (Agregado) */}
        <Card className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Radar className="w-5 h-5 text-[#9847EE]" />
                <h2 className="text-base font-extrabold gp-text-primary">
                  Radar Pedagógico de Riscos (Agregado)
                </h2>
              </div>
              <p className="text-xs gp-text-secondary mt-0.5">
                Distribuição dos tipos de risco mais frequentes na turma {turmaAtual.nomeCurto} para orientar sua próxima aula.
              </p>
            </div>
            <Badge variant="ciano">Tempo real</Badge>
          </div>

          <div className="space-y-3.5">
            {itensRadar.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold gp-text-primary">{item.titulo}</span>
                  <span className="font-extrabold text-[#9847EE] dark:text-[#3CC7E8]">
                    {item.pct}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#D9CBE7]/55 dark:bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full gp-transition ${item.cor}`}
                    style={{ width: `${Math.max(8, item.pct * 1.8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Foco sugerido para a aula */}
          <div className="p-4 rounded-xl bg-[#F3EDF9] dark:bg-[#2A193D] border-l-2 border-l-[#3CC7E8] space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8334DA] dark:text-[#3CC7E8] block">
              O que trabalhar em sala agora
            </span>
            <p className="text-xs sm:text-sm font-semibold gp-text-primary">
              Maior incidência: {principalRisco.titulo} ({principalRisco.pct}%).
            </p>
            <p className="text-xs gp-text-secondary">
              {principalRisco.recomendacao}
            </p>
          </div>
        </Card>

        {/* Participantes Ativos Anônimos (Apenas Nick + Avatar) */}
        <Card className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold gp-text-primary">
                Alunos Ativos (Anônimos)
              </h2>
              <p className="text-xs gp-text-secondary">
                Apenas apelido e avatar • Sem nomes reais.
              </p>
            </div>
            <Badge variant="sucesso">{turmaAtual.totalAlunosAnonimos} ativos</Badge>
          </div>

          <div className="space-y-2.5">
            {turmaAtual.alunosAnonimosAmostra.slice(0, 5).map((aluno) => {
              const isSessaoAtual =
                aluno.nick === alunoSessao.nick &&
                turmaAtual.id === turmaDoAluno.id;
              return (
                <div
                  key={aluno.nick}
                  className={`p-3 rounded-xl flex items-center justify-between gap-3 border ${
                    isSessaoAtual
                      ? 'bg-[#9847EE]/10 dark:bg-[#9847EE]/25 border-[#9847EE]'
                      : 'gp-subtle-surface border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <StudentAvatar
                      avatarId={aluno.avatarId}
                      size={36}
                      className="rounded-xl"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm font-extrabold gp-text-primary truncate">
                          {aluno.nick}
                        </span>
                        {isSessaoAtual && (
                          <span className="text-[11px] font-bold text-[#0D7E9A] dark:text-[#3CC7E8]">
                            • Sessão atual
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] gp-text-secondary">
                        {aluno.promptsCorrigidos} prompts protegidos
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#9847EE] dark:text-[#3CC7E8] shrink-0">
                    {aluno.xp} XP
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] gp-text-secondary">
            Exibindo amostra recente dos {turmaAtual.totalAlunosAnonimos} perfis anônimos engajados na turma {turmaAtual.nomeCurto}.
          </p>
        </Card>
      </div>

      {/* Currículo: BNCC Computação + Lei nº 14.533/2023 + Evolução Semanal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Cumprimento Curricular: BNCC Computação & Lei nº 14.533/2023 */}
        <Card className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#1AA3C4] dark:text-[#3CC7E8]" />
                <h2 className="text-base font-extrabold gp-text-primary">
                  Currículo: BNCC Computação & Lei nº 14.533/2023
                </h2>
              </div>
              <p className="text-xs gp-text-secondary mt-0.5">
                Status de cumprimento das habilidades de Educação Digital (PNED) na turma {turmaAtual.nomeCurto}.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <span className="text-[#8334DA] dark:text-[#AF81E9]">
                BNCC {turmaAtual.aderenciaBnccPct}%
              </span>
              <span className="opacity-40 gp-text-secondary">|</span>
              <span className="text-emerald-700 dark:text-emerald-400">
                PNED {turmaAtual.aderenciaPnedPct}%
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {turmaAtual.habilidadesCurriculares.map((hab) => (
              <div
                key={hab.codigo}
                className="p-3.5 rounded-xl gp-subtle-surface space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-[#3F2757] text-[#3CC7E8] text-[11px] font-extrabold">
                      {hab.codigo}
                    </span>
                    <span className="text-[11px] font-bold text-[#9847EE] dark:text-[#D9CBE7]">
                      {hab.referencia}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold gp-text-primary">
                    {hab.percentual}% cumprida
                  </span>
                </div>
                <p className="text-xs gp-text-secondary">{hab.descricao}</p>
                <BarraProgresso
                  valor={hab.percentual}
                  maximo={100}
                  tipo="xp"
                  mostrarValor={false}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Evolução Semanal do Placar de Segurança */}
        <Card className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-extrabold gp-text-primary">
              Evolução do Letramento Digital
            </h2>
            <p className="text-xs gp-text-secondary">
              Média agregada de segurança nos prompts por semana.
            </p>
          </div>

          <svg
            viewBox="0 0 380 180"
            className="w-full h-44 overflow-visible"
            role="img"
            aria-label="Gráfico de evolução semanal do letramento digital"
          >
            <line
              x1="40"
              y1="15"
              x2="40"
              y2="150"
              stroke="currentColor"
              strokeOpacity="0.25"
            />
            <line
              x1="40"
              y1="150"
              x2="360"
              y2="150"
              stroke="currentColor"
              strokeOpacity="0.25"
            />

            {[0, 25, 50, 75, 100].map((val) => {
              const y = 150 - (val / 100) * 130;
              return (
                <text
                  key={val}
                  x="32"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="currentColor"
                  opacity="0.65"
                >
                  {val}
                </text>
              );
            })}

            {(() => {
              const serie = turmaAtual.evolucaoSemanal;
              const stepX = 310 / Math.max(1, serie.length - 1);
              const pts = serie
                .map((s, idx) => {
                  const x = 40 + idx * stepX;
                  const y = 150 - (s.placar / 100) * 130;
                  return `${x},${y}`;
                })
                .join(' ');

              return (
                <>
                  <polyline
                    fill="none"
                    stroke="#9847EE"
                    strokeWidth="2.8"
                    points={pts}
                  />
                  {serie.map((s, idx) => {
                    const x = 40 + idx * stepX;
                    const y = 150 - (s.placar / 100) * 130;
                    return (
                      <g key={s.semana}>
                        <circle
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#FFFFFF"
                          stroke="#3CC7E8"
                          strokeWidth="2.5"
                        />
                        <text
                          x={x}
                          y={y - 10}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="currentColor"
                        >
                          {s.placar}%
                        </text>
                        <text
                          x={x}
                          y="168"
                          textAnchor="middle"
                          fontSize="10"
                          fill="currentColor"
                          opacity="0.7"
                        >
                          {s.semana}
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            })()}
          </svg>

          <div className="p-3.5 rounded-xl gp-subtle-surface space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#9847EE] dark:text-[#3CC7E8]">
              Módulos atribuídos ({turmaAtual.modulosAtribuidos.length})
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {turmaAtual.modulosAtribuidos.map((m) => (
                <span
                  key={m}
                  className="px-2 py-0.5 rounded-md bg-white dark:bg-[#2B1B3D] text-[11px] font-semibold gp-text-primary border border-[#AF81E9]/25"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeacherPanelPage;
