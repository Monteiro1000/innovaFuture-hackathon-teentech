import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  Play,
  Presentation,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { Card, Botao, Badge } from '@/components/brand';
import { useApp } from '@/context/AppContext';

export interface InstitutionalLoginFormProps {
  role: 'professor' | 'gestor';
  onVoltarPerfil: () => void;
}

export const InstitutionalLoginForm: React.FC<InstitutionalLoginFormProps> = ({
  role,
  onVoltarPerfil,
}) => {
  const navigate = useNavigate();
  const { iniciarSessaoProfessor, iniciarSessaoDirecao } = useApp();

  const isProfessor = role === 'professor';
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setErro(
        isProfessor
          ? 'Informe um e-mail institucional válido ou clique no modo demonstração abaixo.'
          : 'Informe o e-mail da gestão escolar ou clique no modo demonstração abaixo.'
      );
      return;
    }
    if (senha.trim().length < 4) {
      setErro('Digite sua senha (mínimo 4 caracteres) ou use o modo demonstração.');
      return;
    }

    setErro(null);
    if (isProfessor) {
      iniciarSessaoProfessor({ email: email.trim(), modoDemo: false });
      navigate('/professor');
    } else {
      iniciarSessaoDirecao({ email: email.trim(), modoDemo: false });
      navigate('/gestor');
    }
  };

  const entrarModoDemo = () => {
    if (isProfessor) {
      iniciarSessaoProfessor({
        email: 'beatriz.alencar@escolademo.edu.br',
        nome: 'Prof.ª Beatriz Alencar',
        modoDemo: true,
      });
      navigate('/professor');
    } else {
      iniciarSessaoDirecao({
        email: 'direcao@escolademo.edu.br',
        nome: 'Diretoria Pedagógica',
        modoDemo: true,
      });
      navigate('/gestor');
    }
  };

  return (
    <Card className="max-w-lg mx-auto space-y-6 gp-step-enter text-left">
      {/* Barra Superior */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#AF81E9]/20 pb-4">
        <button
          type="button"
          onClick={onVoltarPerfil}
          className="inline-flex items-center gap-1.5 text-xs font-bold gp-text-secondary hover:text-[#9847EE] dark:hover:text-[#3CC7E8] gp-transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar / Trocar perfil</span>
        </button>

        <Badge
          variant={isProfessor ? 'roxo' : 'ciano'}
          icon={
            isProfessor ? (
              <Presentation className="w-3.5 h-3.5" />
            ) : (
              <Building2 className="w-3.5 h-3.5" />
            )
          }
        >
          {isProfessor ? 'Acesso Docente' : 'Acesso Administrativo'}
        </Badge>
      </div>

      {/* Título */}
      <div className="space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-extrabold gp-text-primary">
          {isProfessor ? 'Login do Professor' : 'Login da Direção Escolar'}
        </h2>
        <p className="text-xs sm:text-sm gp-text-secondary leading-relaxed">
          {isProfessor
            ? 'Acesse o painel pedagógico com métricas 100% anônimas das turmas, radar de riscos e habilidades da BNCC.'
            : 'Acompanhe os indicadores executivos da escola, capacidade do plano, conformidade LGPD/BNCC e gestão de turmas.'}
        </p>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor={`email-${role}`}
            className="block text-xs font-extrabold uppercase tracking-wider gp-text-secondary"
          >
            {isProfessor ? 'E-mail institucional' : 'E-mail da gestão'}
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 gp-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id={`email-${role}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (erro) setErro(null);
              }}
              placeholder={
                isProfessor
                  ? 'professor@escola.edu.br'
                  : 'direcao@escola.edu.br'
              }
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-[#221432] border border-[#D9CBE7] dark:border-[#AF81E9]/35 focus:border-[#9847EE] focus:outline-none text-sm gp-text-primary"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`senha-${role}`}
            className="block text-xs font-extrabold uppercase tracking-wider gp-text-secondary"
          >
            Senha
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 gp-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id={`senha-${role}`}
              type="password"
              value={senha}
              onChange={(e) => {
                setSenha(e.target.value);
                if (erro) setErro(null);
              }}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-[#221432] border border-[#D9CBE7] dark:border-[#AF81E9]/35 focus:border-[#9847EE] focus:outline-none text-sm gp-text-primary"
            />
          </div>
        </div>

        {erro && (
          <p
            role="alert"
            className="text-xs font-semibold text-rose-700 dark:text-rose-300 bg-[#F7F2FC] dark:bg-[#1E1230] border border-rose-500/35 border-l-2 border-l-rose-500 px-3.5 py-2.5 rounded-xl"
          >
            {erro}
          </p>
        )}

        <Botao
          type="submit"
          variant="primario"
          size="md"
          fullWidth
          iconRight={<ArrowRight className="w-4 h-4" />}
        >
          {isProfessor ? 'Entrar no Painel do Professor' : 'Entrar no Painel da Direção'}
        </Botao>
      </form>

      {/* Divisor + Botão Discreto de Demonstração */}
      <div className="pt-2 border-t border-[#AF81E9]/20 space-y-3">
        <button
          type="button"
          onClick={entrarModoDemo}
          className="w-full py-2.5 px-4 rounded-xl gp-subtle-surface hover:border-[#9847EE] border border-[#AF81E9]/30 text-xs sm:text-sm font-bold text-[#9847EE] dark:text-[#3CC7E8] inline-flex items-center justify-center gap-2 gp-transition"
        >
          <Play className="w-3.5 h-3.5 fill-current shrink-0" />
          <span>
            {isProfessor
              ? 'Entrar em modo demonstração (Professor)'
              : 'Entrar em modo demonstração (Direção)'}
          </span>
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] gp-text-secondary">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Ambiente seguro • Métricas 100% agregadas e anônimas (LGPD)</span>
        </div>
      </div>
    </Card>
  );
};

export default InstitutionalLoginForm;
