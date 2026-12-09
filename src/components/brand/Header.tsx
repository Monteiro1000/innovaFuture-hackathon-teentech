import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sun,
  Moon,
  Menu,
  X,
  GraduationCap,
  Trophy,
  LayoutGrid,
  Building2,
  Palette,
  Zap,
  ArrowLeftRight,
} from 'lucide-react';
import { LogoGuardianPrompt } from './LogoGuardianPrompt';
import { useApp } from '@/context/AppContext';
import { StudentAvatar } from '@/components/auth/StudentAvatars';

export const Header: React.FC = () => {
  const {
    perfil,
    setPerfil,
    tema,
    toggleTema,
    ultimoEventoXP,
    alunoSessao,
    turmaDoAluno,
  } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);

  const isLanding = location.pathname === '/';
  const isDemoSelector =
    location.pathname === '/entrar' || location.pathname === '/demo';
  const showMarketingNav = isLanding || isDemoSelector;

  const irParaSecao = (anchor: string) => {
    setMenuAberto(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(anchor);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(anchor);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isProfessorRoute = location.pathname.startsWith('/professor');
  const isDirectorRoute =
    location.pathname.startsWith('/gestor') ||
    location.pathname.startsWith('/direcao');
  const isStudentRoute = location.pathname.startsWith('/aluno');

  const labelPerfilAtivo = isProfessorRoute
    ? 'Professor'
    : isDirectorRoute
    ? 'Direção Escolar'
    : isStudentRoute || perfil === 'aluno'
    ? `${alunoSessao.nick} • ${turmaDoAluno.nomeCurto}`
    : 'Trocar Perfil';

  const isTrilhasActive =
    isStudentRoute &&
    (location.search.includes('trilhas') || location.search.includes('simulador'));

  const isMeuEspacoActive = isStudentRoute && !isTrilhasActive;

  return (
    <header className="sticky top-0 z-50 bg-[#3F2757] text-white border-b border-white/10 no-print">
      {/* Toast flutuante de ganho de XP */}
      {ultimoEventoXP && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#9847EE] text-white border border-[#3CC7E8] shadow-lg font-bold text-xs sm:text-sm animate-bounce"
        >
          <Zap className="w-4 h-4 text-[#3CC7E8] shrink-0" />
          <span>{ultimoEventoXP}</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo Oficial à esquerda */}
        <Link
          to="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3CC7E8] rounded-lg py-1"
          aria-label="Guardian Prompt - Página Inicial"
        >
          <LogoGuardianPrompt variant="horizontal" tone="mono" size={34} />
        </Link>

        {/* Navegação Desktop */}
        {showMarketingNav ? (
          <nav
            aria-label="Navegação Principal"
            className="hidden md:flex items-center gap-5"
          >
            <button
              type="button"
              onClick={() => irParaSecao('dinamica')}
              className="text-sm font-medium text-[#D9CBE7] hover:text-white gp-transition"
            >
              Dinâmica
            </button>
            <button
              type="button"
              onClick={() => irParaSecao('perfis')}
              className="text-sm font-medium text-[#D9CBE7] hover:text-white gp-transition"
            >
              Perfis
            </button>
            <button
              type="button"
              onClick={() => irParaSecao('precos')}
              className="text-sm font-medium text-[#D9CBE7] hover:text-white gp-transition"
            >
              Preços
            </button>
            <button
              type="button"
              onClick={() => irParaSecao('etica')}
              className="text-sm font-medium text-[#D9CBE7] hover:text-white gp-transition"
            >
              Ética
            </button>
            <Link
              to="/identidade"
              className="text-sm font-medium text-[#D9CBE7] hover:text-white gp-transition"
            >
              Marca
            </Link>

            <button
              type="button"
              onClick={toggleTema}
              aria-label={
                tema === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'
              }
              title={
                tema === 'light'
                  ? 'Alternar para Modo Escuro'
                  : 'Alternar para Modo Claro'
              }
              className="p-2 rounded-lg text-[#D9CBE7] hover:text-white hover:bg-white/10 gp-transition"
            >
              {tema === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-[#3CC7E8]" />
              )}
            </button>

            <Link
              to="/entrar"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#9847EE] hover:bg-[#8636DC] text-white text-xs sm:text-sm font-bold gp-transition shadow-sm"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>{isLanding ? 'Acessar Plataforma' : 'Trocar Perfil'}</span>
            </Link>
          </nav>
        ) : (
          <>
            <nav
              aria-label="Navegação da Plataforma"
              className="hidden md:flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => {
                  setPerfil('aluno');
                  navigate('/aluno');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold gp-transition ${
                  isMeuEspacoActive
                    ? 'bg-[#D9CBE7] text-[#3F2757]'
                    : 'text-[#D9CBE7] hover:text-white hover:bg-white/10'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Aluno</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPerfil('aluno');
                  navigate('/aluno?aba=trilhas');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold gp-transition ${
                  isTrilhasActive
                    ? 'bg-[#D9CBE7] text-[#3F2757]'
                    : 'text-[#D9CBE7] hover:text-white hover:bg-white/10'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Trilhas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPerfil('professor');
                  navigate('/professor');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold gp-transition ${
                  isProfessorRoute
                    ? 'bg-[#D9CBE7] text-[#3F2757]'
                    : 'text-[#D9CBE7] hover:text-white hover:bg-white/10'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Professor</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPerfil('gestor');
                  navigate('/gestor');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold gp-transition ${
                  isDirectorRoute
                    ? 'bg-[#D9CBE7] text-[#3F2757]'
                    : 'text-[#D9CBE7] hover:text-white hover:bg-white/10'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Direção</span>
              </button>

              <Link
                to="/identidade"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold gp-transition ${
                  location.pathname === '/identidade'
                    ? 'bg-[#D9CBE7] text-[#3F2757]'
                    : 'text-[#D9CBE7] hover:text-white hover:bg-white/10'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Marca</span>
              </Link>
            </nav>

            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTema}
                aria-label={
                  tema === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'
                }
                title={
                  tema === 'light'
                    ? 'Alternar para Modo Escuro'
                    : 'Alternar para Modo Claro'
                }
                className="p-2 rounded-lg text-[#D9CBE7] hover:text-white hover:bg-white/10 gp-transition"
              >
                {tema === 'light' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4 text-[#3CC7E8]" />
                )}
              </button>

              {/* Botão discreto "Trocar Perfil" acessível em todas as telas */}
              <Link
                to="/entrar"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white hover:text-[#3F2757] text-white border border-white/20 text-xs font-bold gp-transition"
                title={`Perfil atual: ${labelPerfilAtivo}. Clique para trocar de perfil.`}
              >
                {isStudentRoute && (
                  <StudentAvatar
                    avatarId={alunoSessao.avatarId}
                    size={20}
                    className="rounded-full"
                  />
                )}
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#3CC7E8]" />
                <span>Trocar Perfil</span>
              </Link>
            </div>
          </>
        )}

        {/* Controles Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          {!isDemoSelector && (
            <Link
              to="/entrar"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-[11px] font-bold text-white"
            >
              <ArrowLeftRight className="w-3 h-3 text-[#3CC7E8]" />
              <span>Trocar Perfil</span>
            </Link>
          )}
          <button
            type="button"
            onClick={toggleTema}
            aria-label="Alternar tema claro/escuro"
            className="p-2 rounded-lg text-[#D9CBE7] hover:bg-white/10"
          >
            {tema === 'light' ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4 text-[#3CC7E8]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            className="p-2 rounded-lg text-white hover:bg-white/10"
          >
            {menuAberto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <div className="md:hidden bg-[#3F2757] border-t border-white/10 px-4 py-4 space-y-2">
          <Link
            to="/aluno"
            onClick={() => {
              setPerfil('aluno');
              setMenuAberto(false);
            }}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#D9CBE7] hover:bg-white/10"
          >
            Tela do Aluno ({alunoSessao.nick} • {turmaDoAluno.nomeCurto})
          </Link>
          <Link
            to="/aluno?aba=trilhas"
            onClick={() => {
              setPerfil('aluno');
              setMenuAberto(false);
            }}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#D9CBE7] hover:bg-white/10"
          >
            Trilhas & Cenários de Risco
          </Link>
          <Link
            to="/professor"
            onClick={() => {
              setPerfil('professor');
              setMenuAberto(false);
            }}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#D9CBE7] hover:bg-white/10"
          >
            Painel do Professor (LGPD)
          </Link>
          <Link
            to="/gestor"
            onClick={() => {
              setPerfil('gestor');
              setMenuAberto(false);
            }}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#D9CBE7] hover:bg-white/10"
          >
            Painel da Direção Escolar
          </Link>
          <Link
            to="/identidade"
            onClick={() => setMenuAberto(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#3CC7E8] hover:bg-white/10"
          >
            Guia de Marca (/identidade)
          </Link>
          <div className="pt-2 border-t border-white/10">
            <Link
              to="/entrar"
              onClick={() => setMenuAberto(false)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9847EE] text-white text-sm font-bold"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Trocar Perfil</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
