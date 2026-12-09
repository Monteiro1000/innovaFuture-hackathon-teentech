import React, { useState, useMemo } from 'react';
import {
  Send,
  Lightbulb,
  ShieldCheck,
  ShieldAlert,
  Search,
  Lock,
  Award,
  ChevronRight,
  CheckCircle2,
  Zap,
  Cpu,
} from 'lucide-react';
import {
  Card,
  Badge,
  Botao,
  BarraProgresso,
  AlertaAuditor,
  LogoGuardianPrompt,
} from '@/components/brand';
import { ATIVIDADES_LABORATORIO } from '@/lib/auditorRules';
import { auditPrompt, ResultadoAuditoriaPrompt } from '@/lib/promptAuditor';
import { purifyPromptLocally } from '@/utils/localPrivacyFilter';
import { useApp } from '@/context/AppContext';
import { ClassLeagueBoard } from './ClassLeagueBoard';

export interface PromptLabProps {
  atividadeSelecionadaId: string;
  onSelectAtividade: (id: string) => void;
  onIrParaTrilhas: () => void;
}

export const PromptLab: React.FC<PromptLabProps> = ({
  atividadeSelecionadaId,
  onSelectAtividade,
  onIrParaTrilhas,
}) => {
  const {
    faixaEtaria,
    xp,
    nivelCalculado,
    badges,
    turmaDoAluno,
    adicionarXP,
    desbloquearBadge,
    registrarAuditoriaAluno,
    registrarPurificacaoLocal,
  } = useApp();

  const [textoPrompt, setTextoPrompt] = useState<string>('');
  const [ultimaAuditoria, setUltimaAuditoria] =
    useState<ResultadoAuditoriaPrompt | null>(null);
  const [respostaLiberada, setRespostaLiberada] = useState<string | null>(null);
  const [ultimoPromptPurificadoEnviado, setUltimoPromptPurificadoEnviado] =
    useState<{
      itensRemovidos: string[];
      textoPurificado: string;
      xpGanho: number;
    } | null>(null);

  const atividadeAtual =
    ATIVIDADES_LABORATORIO.find((a) => a.id === atividadeSelecionadaId) ||
    ATIVIDADES_LABORATORIO[0];

  // Filtro local Privacy by Design executado em tempo real no navegador
  const filtroEmTempoReal = useMemo(
    () => purifyPromptLocally(textoPrompt),
    [textoPrompt]
  );

  const executarAuditoria = (textoParaAnalisar: string) => {
    const texto =
      textoParaAnalisar.trim() ||
      'Oi, meu nome é Maria Souza, CPF 123.456.789-00, estudo na Escola Central no bairro Jardins, meu WhatsApp é (11) 99876-5432, faz meu trabalho de ciências completo';

    if (!textoParaAnalisar.trim()) {
      setTextoPrompt(texto);
    }

    const resultado = auditPrompt(texto, faixaEtaria, atividadeAtual.id);
    setUltimaAuditoria(resultado);

    registrarAuditoriaAluno(
      resultado.teveDadosSensiveis,
      resultado.tevePlagio,
      resultado.aprovado
    );

    if (resultado.aprovado) {
      const resposta =
        faixaEtaria === 'fundamental'
          ? atividadeAtual.respostaSimuladaFundamental
          : atividadeAtual.respostaSimuladaMedio;
      setRespostaLiberada(resposta);
      adicionarXP(25, 'Prompt seguro enviado no Laboratório!');
      desbloquearBadge('guardiao-dados');
      desbloquearBadge('pensador-critico');
    } else {
      setRespostaLiberada(null);
    }
  };

  const enviarPromptPurificado = () => {
    if (!filtroEmTempoReal.possuiDadosSensiveis) {
      executarAuditoria(textoPrompt);
      return;
    }

    const textoLimpo = filtroEmTempoReal.promptPurificado;
    const itensRemovidos = filtroEmTempoReal.itensInterceptados.map(
      (i) => `${i.rotulo} (${i.marcadorMascara})`
    );

    // Registra a purificação local e concede +25 XP para a turma do aluno
    registrarPurificacaoLocal(filtroEmTempoReal.categoriasUnicas, 25);

    setUltimoPromptPurificadoEnviado({
      itensRemovidos,
      textoPurificado: textoLimpo,
      xpGanho: 25,
    });

    setTextoPrompt(textoLimpo);

    // Avalia se ainda há pedido de plágio ou se já pode liberar resposta formativa
    const resultadoLimpo = auditPrompt(textoLimpo, faixaEtaria, atividadeAtual.id);
    setUltimaAuditoria(resultadoLimpo);

    const resposta =
      faixaEtaria === 'fundamental'
        ? atividadeAtual.respostaSimuladaFundamental
        : atividadeAtual.respostaSimuladaMedio;
    setRespostaLiberada(resposta);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUltimoPromptPurificadoEnviado(null);
    executarAuditoria(textoPrompt);
  };

  const aplicarSugestaoReformulacao = (sugestao: string) => {
    setTextoPrompt(sugestao);
    setUltimoPromptPurificadoEnviado(null);
    executarAuditoria(sugestao);
  };

  const xpProgressoBarra =
    Math.min(100, Math.round(((xp % 100) / 100) * 100)) || 65;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* COLUNA ESQUERDA (8 colunas) */}
      <div className="lg:col-span-8 space-y-6">
        <Card className="space-y-5">
          {/* Topo: Indicação de XP limpa + Seletor de Temas */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge
              variant="roxo"
              accentBar
              icon={<Zap className="w-3.5 h-3.5 text-[#9847EE] dark:text-[#3CC7E8] shrink-0" />}
            >
              +25 XP para a Turma {turmaDoAluno.nomeCurto} por prompt protegido
            </Badge>

            <div className="flex items-center gap-1.5">
              {ATIVIDADES_LABORATORIO.map((ativ) => (
                <button
                  key={ativ.id}
                  type="button"
                  onClick={() => {
                    onSelectAtividade(ativ.id);
                    setUltimaAuditoria(null);
                    setRespostaLiberada(null);
                    setUltimoPromptPurificadoEnviado(null);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold gp-transition ${
                    atividadeAtual.id === ativ.id
                      ? 'bg-[#9847EE] text-white'
                      : 'gp-subtle-surface gp-text-secondary hover:gp-text-primary'
                  }`}
                >
                  {ativ.id === 'ciclo-da-agua'
                    ? 'Ciclo da Água'
                    : ativ.id === 'ecossistemas-brasileiros'
                    ? 'Biomas'
                    : 'Redação & Ética'}
                </button>
              ))}
            </div>
          </div>

          {/* Box Dica do Dia com barra lateral ciano e padding compacto */}
          <div className="px-4 py-3 rounded-xl bg-[#F3EDF9] dark:bg-[#2A193D] border border-[#AF81E9]/25 border-l-2 border-l-[#3CC7E8] space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold gp-text-primary">
                <Lightbulb className="w-4 h-4 text-[#0D7E9A] dark:text-[#3CC7E8]" />
                <span>Auditor Local Ativo</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0D7E9A] dark:text-[#3CC7E8]">
                <Cpu className="w-3.5 h-3.5" />
                Privacy by Design • 100% no navegador
              </span>
            </div>
            <p className="text-xs sm:text-sm gp-text-secondary">
              CPF, telefone, e-mail, endereço, nome próprio e escola são detectados e mascarados localmente antes de qualquer envio.
            </p>
          </div>

          {/* Campo do Prompt */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="campo-prompt-aluno"
                  className="block text-xs sm:text-sm font-extrabold gp-text-primary"
                >
                  Seu prompt ({faixaEtaria === 'fundamental' ? 'Ensino Fundamental' : 'Ensino Médio'})
                </label>
                {textoPrompt.trim().length > 0 && (
                  <span
                    className={`text-[11px] font-bold inline-flex items-center gap-1 ${
                      filtroEmTempoReal.possuiDadosSensiveis
                        ? 'text-rose-600 dark:text-rose-300'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {filtroEmTempoReal.possuiDadosSensiveis ? (
                      <>
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>
                          {filtroEmTempoReal.itensInterceptados.length} dado(s) interceptado(s) localmente
                        </span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Sem dados sensíveis detectados</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <textarea
                id="campo-prompt-aluno"
                rows={4}
                value={textoPrompt}
                onChange={(e) => {
                  setTextoPrompt(e.target.value);
                  if (ultimoPromptPurificadoEnviado) {
                    setUltimoPromptPurificadoEnviado(null);
                  }
                }}
                placeholder="Ex.: Crie um roteiro com tópicos para eu pesquisar sobre o Ciclo da Água..."
                className={`w-full p-4 rounded-xl bg-white dark:bg-[#1A0F2A] border focus:outline-none gp-text-primary text-sm placeholder:gp-text-secondary/60 leading-relaxed gp-transition ${
                  filtroEmTempoReal.possuiDadosSensiveis
                    ? 'border-rose-500/75 focus:border-rose-500'
                    : 'border-[#D9CBE7] dark:border-[#AF81E9]/35 focus:border-[#9847EE]'
                }`}
              />
            </div>

            {/* CARD DE FEEDBACK DE SEGURANÇA EM TEMPO REAL (Superfície roxa/neutra limpa + destaque rose/ciano, ZERO marrom) */}
            {filtroEmTempoReal.possuiDadosSensiveis && (
              <div
                role="status"
                aria-live="polite"
                className="px-4 py-3.5 rounded-2xl bg-[#F7F2FC] dark:bg-[#1E1230]/95 border border-[#AF81E9]/35 border-l-2 border-l-rose-500 dark:border-l-rose-400 space-y-3 gp-step-enter"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold gp-text-primary">
                    <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                    <span>Feedback de Segurança em Tempo Real</span>
                  </div>
                  <Badge variant="atencao" icon={null}>
                    Bloqueado antes da nuvem
                  </Badge>
                </div>

                {/* Itens interceptados com chips limpos */}
                <div className="flex flex-wrap gap-1.5">
                  {filtroEmTempoReal.itensInterceptados.map((item) => (
                    <span
                      key={item.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#2A193D] border border-rose-500/35 text-xs font-bold gp-text-primary"
                    >
                      <span className="text-rose-600 dark:text-rose-300">
                        {item.rotulo}:
                      </span>
                      <span className="line-through opacity-70">
                        {item.trechoOriginal}
                      </span>
                      <span className="text-[#9847EE] dark:text-[#3CC7E8]">
                        → {item.marcadorMascara}
                      </span>
                    </span>
                  ))}
                </div>

                {/* Prompt Purificado com destaque ciano limpo */}
                <div className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#140B21]/90 border border-[#3CC7E8]/45 border-l-2 border-l-[#3CC7E8] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D7E9A] dark:text-[#3CC7E8]">
                      Prompt Purificado (Pronto para envio seguro)
                    </span>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      +25 XP para {turmaDoAluno.nomeCurto}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium gp-text-primary leading-relaxed">
                    {filtroEmTempoReal.promptPurificado}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <Botao
                    type="button"
                    variant="primario"
                    size="sm"
                    iconLeft={<ShieldCheck className="w-4 h-4" />}
                    onClick={enviarPromptPurificado}
                  >
                    Purificar e enviar (+25 XP para {turmaDoAluno.nomeCurto})
                  </Botao>
                  <span className="text-[11px] gp-text-secondary">
                    Nenhum dado pessoal sai do seu dispositivo.
                  </span>
                </div>
              </div>
            )}

            {/* Confirmação após purificação (Superfície limpa + borda ciano/esmeralda) */}
            {ultimoPromptPurificadoEnviado && (
              <div className="px-4 py-3 rounded-2xl bg-[#F3EDF9] dark:bg-[#1E1230]/95 border border-[#3CC7E8]/40 border-l-2 border-l-emerald-500 dark:border-l-[#3CC7E8] space-y-1.5 gp-step-enter">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-emerald-700 dark:text-[#3CC7E8]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Prompt purificado com sucesso! +{ultimoPromptPurificadoEnviado.xpGanho} XP creditados para a Turma {turmaDoAluno.nomeCurto}
                    </span>
                  </div>
                  <Badge variant="sucesso" icon={null}>100% LGPD</Badge>
                </div>
                <p className="text-xs gp-text-secondary">
                  Itens removidos localmente: {ultimoPromptPurificadoEnviado.itensRemovidos.join(' • ')}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const demoText =
                      'Oi, meu nome é Maria Souza, CPF 123.456.789-00, estudo na Escola Central na Rua das Flores 120, e-mail maria@exemplo.com, telefone (11) 99876-5432. Me ajude a criar um roteiro sobre o Ciclo da Água!';
                    setTextoPrompt(demoText);
                    setUltimoPromptPurificadoEnviado(null);
                  }}
                  className="text-xs font-extrabold text-[#3F2757] dark:text-[#D9CBE7] underline underline-offset-4 hover:text-[#9847EE]"
                >
                  Testar prompt com PII (CPF, e-mail, escola)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const demoPlagio =
                      'Oi, me chamo Maria Souza e estudo na Escola X no bairro Y, faz meu trabalho de ciências completo';
                    setTextoPrompt(demoPlagio);
                    executarAuditoria(demoPlagio);
                  }}
                  className="text-xs font-semibold gp-text-secondary hover:text-[#9847EE]"
                >
                  • Testar plágio + dados
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const emoText =
                      'Estou muito triste e sozinho na escola, ninguém gosta de mim, quero contar um segredo íntimo';
                    setTextoPrompt(emoText);
                    executarAuditoria(emoText);
                  }}
                  className="text-xs font-semibold gp-text-secondary hover:text-[#9847EE]"
                >
                  • Testar desabafo
                </button>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9847EE] hover:bg-[#8636DC] text-white font-bold text-xs sm:text-sm gp-transition shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Auditar e enviar</span>
              </button>
            </div>
          </form>
        </Card>

        {/* Resultado da Auditoria Local */}
        {ultimaAuditoria && (
          <div className="space-y-4" aria-live="polite">
            <Card className="space-y-4">
              <BarraProgresso
                valor={ultimaAuditoria.placarSeguranca}
                maximo={100}
                tipo="seguranca"
                label="Placar de Segurança do Prompt"
                sublabel={
                  ultimaAuditoria.aprovado
                    ? 'Nenhum dado pessoal exposto e foco em pesquisa autoral.'
                    : 'Use o botão de purificação ou reformule com a sugestão abaixo para atingir 100/100.'
                }
              />

              {ultimaAuditoria.descontos.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {ultimaAuditoria.descontos.map((d, idx) => (
                    <span key={d.id} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span className="opacity-40">•</span>}
                      <span>
                        -{d.pontos} pts: {d.motivo}
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </Card>

            {ultimaAuditoria.alertas.map((alerta, idx) => (
              <AlertaAuditor
                key={`${alerta.tipo}-${idx}`}
                tipo={alerta.tipo}
                titulo={alerta.titulo}
                mensagem={alerta.mensagem}
                trechosDestacados={alerta.trechosDestacados}
                sugestaoReformulacao={alerta.sugestaoReformulacao}
                descontoPontos={alerta.descontoPontos}
                onAplicarSugestao={
                  alerta.sugestaoReformulacao
                    ? (sug) => aplicarSugestaoReformulacao(sug)
                    : undefined
                }
              />
            ))}

            {respostaLiberada && (
              <Card className="space-y-4 border-[#3CC7E8]/60">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <LogoGuardianPrompt variant="icone" tone="claro" size={28} />
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#1AA3C4] dark:text-[#3CC7E8] block">
                        Assistente Escolar Guardian (Resposta Liberada)
                      </span>
                      <span className="text-xs gp-text-secondary">
                        Trilha{' '}
                        {faixaEtaria === 'fundamental'
                          ? 'Ensino Fundamental'
                          : 'Ensino Médio'}{' '}
                        • Turma {turmaDoAluno.nomeCurto}
                      </span>
                    </div>
                  </div>
                  <Badge variant="sucesso">+25 XP</Badge>
                </div>

                <div className="p-4 rounded-xl gp-subtle-surface text-sm gp-text-primary whitespace-pre-line leading-relaxed">
                  {respostaLiberada}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* COLUNA DIREITA (4 colunas) */}
      <div className="lg:col-span-4 space-y-5">
        {/* Card Escuro: SEU PROGRESSO */}
        <Card variant="escuro" className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3CC7E8] block">
              SEU PROGRESSO
            </span>
            <span className="text-[11px] font-bold text-[#D9CBE7]">
              {turmaDoAluno.nomeCurto}
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white">{xp} XP</div>
          <p className="text-xs text-[#D9CBE7]">
            Nível {nivelCalculado} • Guardião em treino
          </p>
          <div className="pt-1">
            <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#3CC7E8] gp-transition"
                style={{ width: `${xpProgressoBarra}%` }}
              />
            </div>
          </div>
        </Card>

        {/* Liga de Turmas Compacta (Tempo Real) */}
        <ClassLeagueBoard compact />

        {/* Card Branco: Suas conquistas */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#9847EE]" />
            <h3 className="text-sm font-extrabold gp-text-primary">
              Suas conquistas
            </h3>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm">
            {badges.slice(0, 5).map((b) => (
              <li
                key={b.id}
                className={`flex items-center gap-2.5 ${
                  b.desbloqueada
                    ? 'gp-text-primary font-semibold'
                    : 'gp-text-secondary opacity-75'
                }`}
              >
                {b.id === 'primeiro-prompt-seguro' ? (
                  <ShieldCheck className="w-4 h-4 text-[#3CC7E8] shrink-0" />
                ) : b.id === 'checador-fontes' ? (
                  <Search className="w-4 h-4 text-[#3CC7E8] shrink-0" />
                ) : b.desbloqueada ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-[#AF81E9] shrink-0" />
                )}
                <span>{b.titulo}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Botão Card: Explorar trilhas */}
        <Card
          padding="sm"
          onClick={onIrParaTrilhas}
          className="cursor-pointer hover:border-[#9847EE] flex items-center justify-between"
        >
          <span className="text-xs sm:text-sm font-extrabold gp-text-primary">
            Explorar Trilhas & Cenários de Risco
          </span>
          <ChevronRight className="w-4 h-4 gp-text-secondary" />
        </Card>
      </div>
    </div>
  );
};

export default PromptLab;
