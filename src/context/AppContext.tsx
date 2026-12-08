import React, { createContext, useContext, useState, useEffect } from 'react';
import { CategoriaDadoInterceptado } from '@/utils/localPrivacyFilter';

export type PerfilUsuario = 'visitante' | 'aluno' | 'professor' | 'gestor';
export type FaixaEtaria = 'fundamental' | 'medio';
export type TemaMarca = 'light' | 'dark';

export interface BadgeConquista {
  id: string;
  titulo: string;
  descricao: string;
  icone: string;
  desbloqueada: boolean;
  dataConquista?: string;
}

export interface AlunoAnonimoResumo {
  nick: string;
  avatarId: string;
  xp: number;
  promptsCorrigidos: number;
  online?: boolean;
}

export interface RadarRiscosTurma {
  dadosPessoais: number;
  checagemFontes: number;
  deepfakes: number;
  cyberbullying: number;
  terceirizacao: number;
}

export interface HabilidadeCurricular {
  codigo: string;
  referencia: 'BNCC Computação' | 'Lei nº 14.533/2023';
  descricao: string;
  percentual: number;
}

export interface TurmaEscolar {
  id: string;
  nomeCurto: string;
  nome: string;
  disciplina: string;
  serie: string;
  faixa: FaixaEtaria;
  professorResponsavel: string;
  codigoConvite: string;
  totalAlunosAnonimos: number;
  xpTurma: number;
  adesaoPercentual: number;
  placarSegurancaMedio: number;
  taxaPromptsCorrigidos: number;
  taxaProtecaoGeolocalizacao: number;
  plagiosEvitados: number;
  dadosSensiveisProtegidos: number;
  modulosConcluidosPct: number;
  aderenciaBnccPct: number;
  aderenciaPnedPct: number;
  modulosAtribuidos: string[];
  moduloMaisDificil: string;
  evolucaoSemanal: { semana: string; placar: number }[];
  aprendizagensPorTema: { tema: string; percentual: number }[];
  radarRiscos: RadarRiscosTurma;
  habilidadesCurriculares: HabilidadeCurricular[];
  alunosAnonimosAmostra: AlunoAnonimoResumo[];
}

export interface ProfessorCadastro {
  id: string;
  nome: string;
  email: string;
  disciplina: string;
  turmasCount: number;
  status: 'Ativo' | 'Convidado';
}

export interface SessaoAluno {
  nick: string;
  avatarId: string;
  turmaId: string;
  codigoEscola: string;
  autenticado: boolean;
  registradoNaTurma: boolean;
}

export interface SessaoInstitucional {
  nome: string;
  email: string;
  modoDemo: boolean;
  autenticado: boolean;
}

interface AppState {
  perfil: PerfilUsuario;
  faixaEtaria: FaixaEtaria;
  tema: TemaMarca;
  xp: number;
  streak: number;
  promptsSegurosCount: number;
  dadosProtegidosCount: number;
  plagiosEvitadosCount: number;
  fasesConcluidas: string[];
  badges: BadgeConquista[];
  turmas: TurmaEscolar[];
  professores: ProfessorCadastro[];
  alunoSessao: SessaoAluno;
  professorSessao: SessaoInstitucional;
  direcaoSessao: SessaoInstitucional;
  capacidadePlanoEscola: number;
  codigoEscolaPadrao: string;
  nomeEscola: string;
}

interface AppContextType extends AppState {
  setPerfil: (perfil: PerfilUsuario) => void;
  setFaixaEtaria: (faixa: FaixaEtaria) => void;
  toggleTema: () => void;
  iniciarSessaoAluno: (dados: {
    nick: string;
    avatarId: string;
    turmaId: string;
    codigoEscola: string;
  }) => void;
  iniciarSessaoProfessor: (dados: {
    email: string;
    nome?: string;
    modoDemo?: boolean;
  }) => void;
  iniciarSessaoDirecao: (dados: {
    email: string;
    nome?: string;
    modoDemo?: boolean;
  }) => void;
  adicionarXP: (pontos: number, motivo?: string) => void;
  desbloquearBadge: (badgeId: string) => void;
  concluirFase: (
    faseId: string,
    xpGanho: number,
    badgeId?: string,
    categoriaRisco?: keyof RadarRiscosTurma
  ) => void;
  registrarAuditoriaAluno: (
    teveDados: boolean,
    tevePlagio: boolean,
    seguro: boolean
  ) => void;
  registrarPurificacaoLocal: (
    categorias: CategoriaDadoInterceptado[],
    xpGanho?: number
  ) => void;
  criarTurma: (novaTurma: {
    nome: string;
    serie: string;
    faixa: FaixaEtaria;
    professorResponsavel?: string;
    disciplina?: string;
    modulosAtribuidos: string[];
  }) => TurmaEscolar;
  cadastrarProfessor: (prof: {
    nome: string;
    email: string;
    disciplina: string;
  }) => ProfessorCadastro;
  atribuirModuloTurma: (turmaId: string, moduloNome: string) => void;
  resetarDemo: () => void;
  turmaDoAluno: TurmaEscolar;
  posicaoTurmaNaLiga: number;
  rankingLigaTurmas: TurmaEscolar[];
  totalAlunosEscola: number;
  nivelCalculado: number;
  ultimoEventoXP: string | null;
}

const STORAGE_KEY = 'guardian_prompt_demo_v3';

const INITIAL_BADGES: BadgeConquista[] = [
  {
    id: 'primeiro-prompt-seguro',
    titulo: 'Primeiro prompt seguro',
    descricao: 'Enviou um comando formativo sem expor informações pessoais.',
    icone: 'ShieldCheck',
    desbloqueada: true,
    dataConquista: 'Hoje',
  },
  {
    id: 'checador-fontes',
    titulo: 'Olho de fonte',
    descricao: 'Verificou autoria, data e referências antes de confiar em uma informação.',
    icone: 'SearchCheck',
    desbloqueada: true,
    dataConquista: 'Hoje',
  },
  {
    id: 'guardiao-dados',
    titulo: 'Guardião de dados',
    descricao: 'Purificou um prompt removendo CPF, telefone, nome real ou escola.',
    icone: 'Lock',
    desbloqueada: false,
  },
  {
    id: 'pensador-critico',
    titulo: 'Mente autônoma',
    descricao: 'Transformou um pedido de trabalho pronto em roteiro de pesquisa própria.',
    icone: 'BrainCircuit',
    desbloqueada: false,
  },
  {
    id: 'detetive-deepfake',
    titulo: 'Caçador de Deepfakes',
    descricao: 'Identificou sinais visuais e sonoros de mídia sintética no simulador.',
    icone: 'Eye',
    desbloqueada: false,
  },
  {
    id: 'defensor-respeito',
    titulo: 'Escudo Anti-Cyberbullying',
    descricao: 'Agiu com empatia e amparo legal (ECA/LGPD) diante de violência digital.',
    icone: 'HeartHandshake',
    desbloqueada: false,
  },
];

const HABILIDADES_FUNDAMENTAL: HabilidadeCurricular[] = [
  {
    codigo: 'EF08CO07',
    referencia: 'BNCC Computação',
    descricao: 'Compartilhar informações com segurança, privacidade e responsabilidade.',
    percentual: 88,
  },
  {
    codigo: 'EF09CO10',
    referencia: 'BNCC Computação',
    descricao: 'Avaliar veracidade e confiabilidade de fontes e mídias digitais.',
    percentual: 76,
  },
  {
    codigo: 'PNED • Art. 3º',
    referencia: 'Lei nº 14.533/2023',
    descricao: 'Letramento digital, cidadania digital e prevenção à violência online.',
    percentual: 84,
  },
];

const HABILIDADES_MEDIO: HabilidadeCurricular[] = [
  {
    codigo: 'EM13CO16',
    referencia: 'BNCC Computação',
    descricao: 'Analisar implicações éticas, legais e de privacidade (LGPD) em sistemas de IA.',
    percentual: 91,
  },
  {
    codigo: 'EM13CO23',
    referencia: 'BNCC Computação',
    descricao: 'Investigar desinformação, vieses algorítmicos e mídias sintéticas (deepfakes).',
    percentual: 80,
  },
  {
    codigo: 'PNED • Art. 4º',
    referencia: 'Lei nº 14.533/2023',
    descricao: 'Educação digital escolar voltada ao pensamento crítico e autoria responsável.',
    percentual: 89,
  },
];

/**
 * 9 turmas padrão (6 Fundamental + 3 Médio) totalizando exatamente 132 / 150 alunos ativos.
 */
const INITIAL_TURMAS: TurmaEscolar[] = [
  {
    id: 'turma-6a',
    nomeCurto: '6º Ano A',
    nome: '6º Ano A',
    disciplina: 'Ciências & Cultura Digital',
    serie: '6º Ano • Ensino Fundamental',
    faixa: 'fundamental',
    professorResponsavel: 'Prof.ª Camila Nogueira',
    codigoConvite: 'GP-6A-2026',
    totalAlunosAnonimos: 14,
    xpTurma: 1940,
    adesaoPercentual: 86,
    placarSegurancaMedio: 79,
    taxaPromptsCorrigidos: 91,
    taxaProtecaoGeolocalizacao: 82,
    plagiosEvitados: 14,
    dadosSensiveisProtegidos: 31,
    modulosConcluidosPct: 74,
    aderenciaBnccPct: 84,
    aderenciaPnedPct: 86,
    modulosAtribuidos: ['Vazamento de Dados', 'Deepfakes', 'Cyberbullying'],
    moduloMaisDificil: 'Verificação de Fontes',
    evolucaoSemanal: [
      { semana: 'S1', placar: 60 },
      { semana: 'S2', placar: 67 },
      { semana: 'S3', placar: 73 },
      { semana: 'S4', placar: 79 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 84 },
      { tema: 'Fontes', percentual: 68 },
      { tema: 'Deepfake', percentual: 64 },
      { tema: 'Respeito', percentual: 82 },
    ],
    radarRiscos: {
      dadosPessoais: 38,
      checagemFontes: 24,
      deepfakes: 18,
      cyberbullying: 11,
      terceirizacao: 9,
    },
    habilidadesCurriculares: HABILIDADES_FUNDAMENTAL,
    alunosAnonimosAmostra: [
      { nick: 'RaposaPixel01', avatarId: 'raposa-pixel', xp: 210, promptsCorrigidos: 6, online: true },
      { nick: 'AstroCiano12', avatarId: 'astro-ciano', xp: 185, promptsCorrigidos: 5, online: true },
      { nick: 'CorujaLuz', avatarId: 'coruja-digital', xp: 160, promptsCorrigidos: 4 },
      { nick: 'RoboVerde6A', avatarId: 'robo-guardiao', xp: 145, promptsCorrigidos: 3 },
    ],
  },
  {
    id: 'turma-6b',
    nomeCurto: '6º Ano B',
    nome: '6º Ano B',
    disciplina: 'Língua Portuguesa & IA',
    serie: '6º Ano • Ensino Fundamental',
    faixa: 'fundamental',
    professorResponsavel: 'Prof.ª Camila Nogueira',
    codigoConvite: 'GP-6B-2026',
    totalAlunosAnonimos: 13,
    xpTurma: 1780,
    adesaoPercentual: 81,
    placarSegurancaMedio: 77,
    taxaPromptsCorrigidos: 88,
    taxaProtecaoGeolocalizacao: 79,
    plagiosEvitados: 11,
    dadosSensiveisProtegidos: 27,
    modulosConcluidosPct: 70,
    aderenciaBnccPct: 81,
    aderenciaPnedPct: 83,
    modulosAtribuidos: ['Vazamento de Dados', 'Verificação de Fontes'],
    moduloMaisDificil: 'Identificação de Deepfakes',
    evolucaoSemanal: [
      { semana: 'S1', placar: 58 },
      { semana: 'S2', placar: 65 },
      { semana: 'S3', placar: 71 },
      { semana: 'S4', placar: 77 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 80 },
      { tema: 'Fontes', percentual: 66 },
      { tema: 'Deepfake', percentual: 59 },
      { tema: 'Respeito', percentual: 79 },
    ],
    radarRiscos: {
      dadosPessoais: 41,
      checagemFontes: 22,
      deepfakes: 19,
      cyberbullying: 10,
      terceirizacao: 8,
    },
    habilidadesCurriculares: HABILIDADES_FUNDAMENTAL,
    alunosAnonimosAmostra: [
      { nick: 'GatoSolar6B', avatarId: 'gato-quantico', xp: 190, promptsCorrigidos: 5, online: true },
      { nick: 'FalcaoAzul', avatarId: 'falcao-cyber', xp: 170, promptsCorrigidos: 4 },
      { nick: 'LinceMestre', avatarId: 'lince-tech', xp: 150, promptsCorrigidos: 4 },
    ],
  },
  {
    id: 'turma-7a',
    nomeCurto: '7º Ano A',
    nome: '7º Ano A',
    disciplina: 'Cidadania Digital',
    serie: '7º Ano • Ensino Fundamental',
    faixa: 'fundamental',
    professorResponsavel: 'Prof. Rodrigo Mendes',
    codigoConvite: 'GP-7A-2026',
    totalAlunosAnonimos: 15,
    xpTurma: 2150,
    adesaoPercentual: 87,
    placarSegurancaMedio: 82,
    taxaPromptsCorrigidos: 92,
    taxaProtecaoGeolocalizacao: 84,
    plagiosEvitados: 18,
    dadosSensiveisProtegidos: 35,
    modulosConcluidosPct: 76,
    aderenciaBnccPct: 86,
    aderenciaPnedPct: 88,
    modulosAtribuidos: ['Vazamento de Dados', 'Deepfakes', 'Cyberbullying'],
    moduloMaisDificil: 'Deepfakes e Áudio Sintético',
    evolucaoSemanal: [
      { semana: 'S1', placar: 62 },
      { semana: 'S2', placar: 69 },
      { semana: 'S3', placar: 76 },
      { semana: 'S4', placar: 82 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 86 },
      { tema: 'Fontes', percentual: 71 },
      { tema: 'Deepfake', percentual: 63 },
      { tema: 'Respeito', percentual: 84 },
    ],
    radarRiscos: {
      dadosPessoais: 34,
      checagemFontes: 23,
      deepfakes: 22,
      cyberbullying: 12,
      terceirizacao: 9,
    },
    habilidadesCurriculares: HABILIDADES_FUNDAMENTAL,
    alunosAnonimosAmostra: [
      { nick: 'DragaoBit7A', avatarId: 'dragao-codigo', xp: 245, promptsCorrigidos: 7, online: true },
      { nick: 'NovaEscudo', avatarId: 'robo-guardiao', xp: 215, promptsCorrigidos: 6, online: true },
      { nick: 'CorujaNeo', avatarId: 'coruja-digital', xp: 190, promptsCorrigidos: 5 },
    ],
  },
  {
    id: 'turma-8a',
    nomeCurto: '8º Ano A',
    nome: '8º Ano A',
    disciplina: 'Ciências & Pesquisa Crítica',
    serie: '8º Ano • Ensino Fundamental',
    faixa: 'fundamental',
    professorResponsavel: 'Prof. Rodrigo Mendes',
    codigoConvite: 'GP-8A-2026',
    totalAlunosAnonimos: 16,
    xpTurma: 2390,
    adesaoPercentual: 89,
    placarSegurancaMedio: 84,
    taxaPromptsCorrigidos: 94,
    taxaProtecaoGeolocalizacao: 87,
    plagiosEvitados: 21,
    dadosSensiveisProtegidos: 42,
    modulosConcluidosPct: 81,
    aderenciaBnccPct: 89,
    aderenciaPnedPct: 90,
    modulosAtribuidos: ['Vazamento de Dados', 'Deepfakes', 'Verificação de Fontes', 'Cyberbullying'],
    moduloMaisDificil: 'Identificação de Deepfakes',
    evolucaoSemanal: [
      { semana: 'S1', placar: 65 },
      { semana: 'S2', placar: 72 },
      { semana: 'S3', placar: 78 },
      { semana: 'S4', placar: 84 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 88 },
      { tema: 'Fontes', percentual: 75 },
      { tema: 'Deepfake', percentual: 66 },
      { tema: 'Respeito', percentual: 87 },
    ],
    radarRiscos: {
      dadosPessoais: 32,
      checagemFontes: 25,
      deepfakes: 21,
      cyberbullying: 12,
      terceirizacao: 10,
    },
    habilidadesCurriculares: HABILIDADES_FUNDAMENTAL,
    alunosAnonimosAmostra: [
      { nick: 'LinceCiano08', avatarId: 'lince-tech', xp: 265, promptsCorrigidos: 8, online: true },
      { nick: 'AstroPulse', avatarId: 'astro-ciano', xp: 230, promptsCorrigidos: 6, online: true },
      { nick: 'RaposaZen', avatarId: 'raposa-pixel', xp: 205, promptsCorrigidos: 5 },
    ],
  },
  {
    id: 'turma-9a',
    nomeCurto: '9º Ano A',
    nome: '9º Ano A',
    disciplina: 'Geografia & Fontes Digitais',
    serie: '9º Ano • Ensino Fundamental',
    faixa: 'fundamental',
    professorResponsavel: 'Prof.ª Beatriz Alencar',
    codigoConvite: 'GP-9A-2026',
    totalAlunosAnonimos: 16,
    xpTurma: 2640,
    adesaoPercentual: 92,
    placarSegurancaMedio: 86,
    taxaPromptsCorrigidos: 95,
    taxaProtecaoGeolocalizacao: 89,
    plagiosEvitados: 24,
    dadosSensiveisProtegidos: 46,
    modulosConcluidosPct: 84,
    aderenciaBnccPct: 91,
    aderenciaPnedPct: 92,
    modulosAtribuidos: ['Vazamento de Dados', 'Verificação de Fontes', 'Deepfakes'],
    moduloMaisDificil: 'Verificação Cruzada de Fontes',
    evolucaoSemanal: [
      { semana: 'S1', placar: 67 },
      { semana: 'S2', placar: 74 },
      { semana: 'S3', placar: 81 },
      { semana: 'S4', placar: 86 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 90 },
      { tema: 'Fontes', percentual: 78 },
      { tema: 'Deepfake', percentual: 71 },
      { tema: 'Respeito', percentual: 88 },
    ],
    radarRiscos: {
      dadosPessoais: 31,
      checagemFontes: 27,
      deepfakes: 19,
      cyberbullying: 11,
      terceirizacao: 12,
    },
    habilidadesCurriculares: HABILIDADES_FUNDAMENTAL,
    alunosAnonimosAmostra: [
      { nick: 'FalcaoVortex', avatarId: 'falcao-cyber', xp: 290, promptsCorrigidos: 9, online: true },
      { nick: 'GatoQuantico9', avatarId: 'gato-quantico', xp: 255, promptsCorrigidos: 7, online: true },
      { nick: 'CorujaAlfa', avatarId: 'coruja-digital', xp: 220, promptsCorrigidos: 6 },
    ],
  },
  {
    id: 'turma-9b',
    nomeCurto: '9º Ano B',
    nome: '9º Ano B',
    disciplina: 'Tecnologia & Ética Digital',
    serie: '9º Ano • Ensino Fundamental',
    faixa: 'fundamental',
    professorResponsavel: 'Prof.ª Beatriz Alencar',
    codigoConvite: 'GP-9B-2026',
    totalAlunosAnonimos: 15,
    xpTurma: 2520,
    adesaoPercentual: 91,
    placarSegurancaMedio: 85,
    taxaPromptsCorrigidos: 96,
    taxaProtecaoGeolocalizacao: 88,
    plagiosEvitados: 22,
    dadosSensiveisProtegidos: 44,
    modulosConcluidosPct: 82,
    aderenciaBnccPct: 90,
    aderenciaPnedPct: 91,
    modulosAtribuidos: ['Vazamento de Dados', 'Deepfakes', 'Verificação de Fontes', 'Cyberbullying'],
    moduloMaisDificil: 'Reconhecimento de Deepfakes',
    evolucaoSemanal: [
      { semana: 'S1', placar: 66 },
      { semana: 'S2', placar: 73 },
      { semana: 'S3', placar: 79 },
      { semana: 'S4', placar: 85 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 89 },
      { tema: 'Fontes', percentual: 76 },
      { tema: 'Deepfake', percentual: 69 },
      { tema: 'Respeito', percentual: 86 },
    ],
    radarRiscos: {
      dadosPessoais: 35,
      checagemFontes: 24,
      deepfakes: 20,
      cyberbullying: 11,
      terceirizacao: 10,
    },
    habilidadesCurriculares: HABILIDADES_FUNDAMENTAL,
    alunosAnonimosAmostra: [
      { nick: 'CyberFalcao99', avatarId: 'falcao-cyber', xp: 270, promptsCorrigidos: 8, online: true },
      { nick: 'RoboSabio26', avatarId: 'robo-guardiao', xp: 240, promptsCorrigidos: 7, online: true },
      { nick: 'RaposaNeon', avatarId: 'raposa-pixel', xp: 215, promptsCorrigidos: 5 },
      { nick: 'DragaoCiano', avatarId: 'dragao-codigo', xp: 195, promptsCorrigidos: 4 },
    ],
  },
  {
    id: 'turma-1em',
    nomeCurto: '1º Ano EM',
    nome: '1º Ano EM',
    disciplina: 'Redação & Letramento em IA',
    serie: '1ª Série • Ensino Médio',
    faixa: 'medio',
    professorResponsavel: 'Prof. Marcelo Tavares',
    codigoConvite: 'GP-1EM-2026',
    totalAlunosAnonimos: 15,
    xpTurma: 2780,
    adesaoPercentual: 93,
    placarSegurancaMedio: 88,
    taxaPromptsCorrigidos: 96,
    taxaProtecaoGeolocalizacao: 91,
    plagiosEvitados: 29,
    dadosSensiveisProtegidos: 49,
    modulosConcluidosPct: 86,
    aderenciaBnccPct: 93,
    aderenciaPnedPct: 94,
    modulosAtribuidos: ['Autodeterminação Informativa (LGPD)', 'Alucinações & Fontes', 'Deepfakes', 'Cyberbullying'],
    moduloMaisDificil: 'Alucinações Bibliográficas em IA',
    evolucaoSemanal: [
      { semana: 'S1', placar: 70 },
      { semana: 'S2', placar: 77 },
      { semana: 'S3', placar: 83 },
      { semana: 'S4', placar: 88 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 92 },
      { tema: 'Fontes', percentual: 80 },
      { tema: 'Deepfake', percentual: 74 },
      { tema: 'Respeito', percentual: 90 },
    ],
    radarRiscos: {
      dadosPessoais: 29,
      checagemFontes: 28,
      deepfakes: 20,
      cyberbullying: 10,
      terceirizacao: 13,
    },
    habilidadesCurriculares: HABILIDADES_MEDIO,
    alunosAnonimosAmostra: [
      { nick: 'CorujaCodigo', avatarId: 'coruja-digital', xp: 310, promptsCorrigidos: 9, online: true },
      { nick: 'LinceQuantum', avatarId: 'lince-tech', xp: 285, promptsCorrigidos: 8, online: true },
      { nick: 'AstroRedacao', avatarId: 'astro-ciano', xp: 260, promptsCorrigidos: 7 },
    ],
  },
  {
    id: 'turma-2em',
    nomeCurto: '2º Ano EM',
    nome: '2º Ano EM',
    disciplina: 'Sociologia & Ética Algorítmica',
    serie: '2ª Série • Ensino Médio',
    faixa: 'medio',
    professorResponsavel: 'Prof. Marcelo Tavares',
    codigoConvite: 'GP-2EM-2026',
    totalAlunosAnonimos: 14,
    xpTurma: 2490,
    adesaoPercentual: 88,
    placarSegurancaMedio: 86,
    taxaPromptsCorrigidos: 94,
    taxaProtecaoGeolocalizacao: 90,
    plagiosEvitados: 26,
    dadosSensiveisProtegidos: 39,
    modulosConcluidosPct: 83,
    aderenciaBnccPct: 90,
    aderenciaPnedPct: 91,
    modulosAtribuidos: ['Ética em LLMs', 'Checagem de Fontes', 'Prevenção a Deepfakes'],
    moduloMaisDificil: 'Vieses e Desinformação Sintética',
    evolucaoSemanal: [
      { semana: 'S1', placar: 69 },
      { semana: 'S2', placar: 75 },
      { semana: 'S3', placar: 81 },
      { semana: 'S4', placar: 86 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 90 },
      { tema: 'Fontes', percentual: 79 },
      { tema: 'Deepfake', percentual: 73 },
      { tema: 'Respeito', percentual: 88 },
    ],
    radarRiscos: {
      dadosPessoais: 27,
      checagemFontes: 29,
      deepfakes: 22,
      cyberbullying: 9,
      terceirizacao: 13,
    },
    habilidadesCurriculares: HABILIDADES_MEDIO,
    alunosAnonimosAmostra: [
      { nick: 'DragaoEtica', avatarId: 'dragao-codigo', xp: 275, promptsCorrigidos: 7, online: true },
      { nick: 'GatoSintese', avatarId: 'gato-quantico', xp: 245, promptsCorrigidos: 6 },
      { nick: 'FalcaoCritico', avatarId: 'falcao-cyber', xp: 225, promptsCorrigidos: 5 },
    ],
  },
  {
    id: 'turma-3em',
    nomeCurto: '3º Ano EM',
    nome: '3º Ano EM',
    disciplina: 'Projeto de Vida & Pesquisa ENEM',
    serie: '3ª Série • Ensino Médio',
    faixa: 'medio',
    professorResponsavel: 'Prof.ª Helena Vasconcelos',
    codigoConvite: 'GP-3EM-2026',
    totalAlunosAnonimos: 14,
    xpTurma: 2860,
    adesaoPercentual: 95,
    placarSegurancaMedio: 90,
    taxaPromptsCorrigidos: 97,
    taxaProtecaoGeolocalizacao: 93,
    plagiosEvitados: 31,
    dadosSensiveisProtegidos: 45,
    modulosConcluidosPct: 89,
    aderenciaBnccPct: 95,
    aderenciaPnedPct: 96,
    modulosAtribuidos: ['Coautoria Crítica (ENEM)', 'LGPD Art. 14', 'Mídias Sintéticas'],
    moduloMaisDificil: 'Auditoria de Referências Científicas',
    evolucaoSemanal: [
      { semana: 'S1', placar: 74 },
      { semana: 'S2', placar: 80 },
      { semana: 'S3', placar: 86 },
      { semana: 'S4', placar: 90 },
    ],
    aprendizagensPorTema: [
      { tema: 'Privacidade', percentual: 94 },
      { tema: 'Fontes', percentual: 85 },
      { tema: 'Deepfake', percentual: 78 },
      { tema: 'Respeito', percentual: 93 },
    ],
    radarRiscos: {
      dadosPessoais: 24,
      checagemFontes: 31,
      deepfakes: 21,
      cyberbullying: 8,
      terceirizacao: 16,
    },
    habilidadesCurriculares: HABILIDADES_MEDIO,
    alunosAnonimosAmostra: [
      { nick: 'AstroENEM3M', avatarId: 'astro-ciano', xp: 340, promptsCorrigidos: 10, online: true },
      { nick: 'GuardiaoLogos', avatarId: 'robo-guardiao', xp: 305, promptsCorrigidos: 8, online: true },
      { nick: 'RaposaDados', avatarId: 'raposa-pixel', xp: 280, promptsCorrigidos: 7 },
    ],
  },
];

const INITIAL_PROFESSORES: ProfessorCadastro[] = [
  {
    id: 'prof-1',
    nome: 'Prof.ª Camila Nogueira',
    email: 'camila.nogueira@escolademo.edu.br',
    disciplina: 'Ciências & Cultura Digital',
    turmasCount: 2,
    status: 'Ativo',
  },
  {
    id: 'prof-2',
    nome: 'Prof. Rodrigo Mendes',
    email: 'rodrigo.mendes@escolademo.edu.br',
    disciplina: 'Cidadania Digital & Ciências',
    turmasCount: 2,
    status: 'Ativo',
  },
  {
    id: 'prof-3',
    nome: 'Prof.ª Beatriz Alencar',
    email: 'beatriz.alencar@escolademo.edu.br',
    disciplina: 'Tecnologia & Ética Digital',
    turmasCount: 2,
    status: 'Ativo',
  },
  {
    id: 'prof-4',
    nome: 'Prof. Marcelo Tavares',
    email: 'marcelo.tavares@escolademo.edu.br',
    disciplina: 'Redação & Sociologia',
    turmasCount: 2,
    status: 'Ativo',
  },
  {
    id: 'prof-5',
    nome: 'Prof.ª Helena Vasconcelos',
    email: 'helena.vasconcelos@escolademo.edu.br',
    disciplina: 'Projeto de Vida & Pesquisa',
    turmasCount: 1,
    status: 'Ativo',
  },
];

const DEFAULT_STATE: AppState = {
  perfil: 'visitante',
  faixaEtaria: 'fundamental',
  tema: 'light',
  xp: 240,
  streak: 5,
  promptsSegurosCount: 4,
  dadosProtegidosCount: 6,
  plagiosEvitadosCount: 3,
  fasesConcluidas: ['trilha-fund-1'],
  badges: INITIAL_BADGES,
  turmas: INITIAL_TURMAS,
  professores: INITIAL_PROFESSORES,
  alunoSessao: {
    nick: 'GuardiaoPixel',
    avatarId: 'robo-guardiao',
    turmaId: 'turma-9b',
    codigoEscola: 'ESCOLA-DEMO-2026',
    autenticado: false,
    registradoNaTurma: false,
  },
  professorSessao: {
    nome: 'Prof.ª Beatriz Alencar',
    email: 'beatriz.alencar@escolademo.edu.br',
    modoDemo: true,
    autenticado: false,
  },
  direcaoSessao: {
    nome: 'Diretoria Pedagógica',
    email: 'direcao@escolademo.edu.br',
    modoDemo: true,
    autenticado: false,
  },
  capacidadePlanoEscola: 150,
  codigoEscolaPadrao: 'ESCOLA-DEMO-2026',
  nomeEscola: 'Colégio Inovação Segura',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_STATE,
          ...parsed,
          alunoSessao: { ...DEFAULT_STATE.alunoSessao, ...(parsed.alunoSessao || {}) },
          professorSessao: { ...DEFAULT_STATE.professorSessao, ...(parsed.professorSessao || {}) },
          direcaoSessao: { ...DEFAULT_STATE.direcaoSessao, ...(parsed.direcaoSessao || {}) },
        };
      }
    } catch {
      // fallback
    }
    return DEFAULT_STATE;
  });

  const [ultimoEventoXP, setUltimoEventoXP] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.tema === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [state.tema]);

  const notificarXP = (mensagem: string) => {
    setUltimoEventoXP(mensagem);
    setTimeout(() => {
      setUltimoEventoXP((atual) => (atual === mensagem ? null : atual));
    }, 4000);
  };

  const setPerfil = (perfil: PerfilUsuario) => {
    setState((prev) => ({ ...prev, perfil }));
  };

  const setFaixaEtaria = (faixaEtaria: FaixaEtaria) => {
    setState((prev) => ({ ...prev, faixaEtaria }));
  };

  const toggleTema = () => {
    setState((prev) => ({
      ...prev,
      tema: prev.tema === 'light' ? 'dark' : 'light',
    }));
  };

  const iniciarSessaoAluno = (dados: {
    nick: string;
    avatarId: string;
    turmaId: string;
    codigoEscola: string;
  }) => {
    setState((prev) => {
      const turmaAlvo =
        prev.turmas.find((t) => t.id === dados.turmaId) || prev.turmas[5];
      const jaRegistrado = prev.alunoSessao.registradoNaTurma;
      const turmaAnteriorId = prev.alunoSessao.turmaId;

      const turmasAtualizadas = prev.turmas.map((t) => {
        // Remove nick anterior se trocou de turma na mesma sessão
        let amostraLimpa = t.alunosAnonimosAmostra.filter(
          (a) => a.nick !== prev.alunoSessao.nick && a.nick !== dados.nick
        );
        let total = t.totalAlunosAnonimos;

        if (jaRegistrado && t.id === turmaAnteriorId && t.id !== turmaAlvo.id) {
          total = Math.max(1, total - 1);
        }

        if (t.id === turmaAlvo.id) {
          if (!jaRegistrado || turmaAnteriorId !== turmaAlvo.id) {
            total = total + 1;
          }
          amostraLimpa = [
            {
              nick: dados.nick,
              avatarId: dados.avatarId,
              xp: prev.xp,
              promptsCorrigidos: prev.dadosProtegidosCount,
              online: true,
            },
            ...amostraLimpa,
          ];
        }

        return {
          ...t,
          totalAlunosAnonimos: total,
          alunosAnonimosAmostra: amostraLimpa,
        };
      });

      return {
        ...prev,
        perfil: 'aluno',
        faixaEtaria: turmaAlvo.faixa,
        turmas: turmasAtualizadas,
        alunoSessao: {
          nick: dados.nick,
          avatarId: dados.avatarId,
          turmaId: turmaAlvo.id,
          codigoEscola: dados.codigoEscola.trim() || prev.codigoEscolaPadrao,
          autenticado: true,
          registradoNaTurma: true,
        },
      };
    });
  };

  const iniciarSessaoProfessor = (dados: {
    email: string;
    nome?: string;
    modoDemo?: boolean;
  }) => {
    setState((prev) => ({
      ...prev,
      perfil: 'professor',
      professorSessao: {
        nome:
          dados.nome ||
          (dados.modoDemo ? 'Prof.ª Beatriz Alencar' : dados.email.split('@')[0] || 'Docente'),
        email: dados.email || 'beatriz.alencar@escolademo.edu.br',
        modoDemo: Boolean(dados.modoDemo),
        autenticado: true,
      },
    }));
  };

  const iniciarSessaoDirecao = (dados: {
    email: string;
    nome?: string;
    modoDemo?: boolean;
  }) => {
    setState((prev) => ({
      ...prev,
      perfil: 'gestor',
      direcaoSessao: {
        nome:
          dados.nome ||
          (dados.modoDemo ? 'Diretoria Pedagógica' : dados.email.split('@')[0] || 'Gestão Escolar'),
        email: dados.email || 'direcao@escolademo.edu.br',
        modoDemo: Boolean(dados.modoDemo),
        autenticado: true,
      },
    }));
  };

  const adicionarXP = (pontos: number, motivo?: string) => {
    let nomeTurmaAtual = '9º Ano B';
    setState((prev) => {
      const turmaId = prev.alunoSessao.turmaId;
      const novoXP = prev.xp + pontos;

      const turmasAtualizadas = prev.turmas.map((t) => {
        if (t.id !== turmaId) return t;
        nomeTurmaAtual = t.nomeCurto;
        return {
          ...t,
          xpTurma: t.xpTurma + pontos,
          alunosAnonimosAmostra: t.alunosAnonimosAmostra.map((a) =>
            a.nick === prev.alunoSessao.nick ? { ...a, xp: novoXP } : a
          ),
        };
      });

      return {
        ...prev,
        xp: novoXP,
        turmas: turmasAtualizadas,
      };
    });

    if (motivo) {
      notificarXP(`+${pontos} XP para a Turma ${nomeTurmaAtual} • ${motivo}`);
    }
  };

  const desbloquearBadge = (badgeId: string) => {
    setState((prev) => ({
      ...prev,
      badges: prev.badges.map((b) =>
        b.id === badgeId && !b.desbloqueada
          ? {
              ...b,
              desbloqueada: true,
              dataConquista: new Date().toLocaleDateString('pt-BR'),
            }
          : b
      ),
    }));
  };

  const concluirFase = (
    faseId: string,
    xpGanho: number,
    badgeId?: string,
    categoriaRisco?: keyof RadarRiscosTurma
  ) => {
    let nomeTurmaAtual = '9º Ano B';
    let pontosEfetivos = xpGanho;

    setState((prev) => {
      const jaConcluida = prev.fasesConcluidas.includes(faseId);
      pontosEfetivos = jaConcluida ? Math.round(xpGanho / 2) : xpGanho;
      const novasFases = jaConcluida
        ? prev.fasesConcluidas
        : [...prev.fasesConcluidas, faseId];

      const novasBadges = badgeId
        ? prev.badges.map((b) =>
            b.id === badgeId
              ? {
                  ...b,
                  desbloqueada: true,
                  dataConquista:
                    b.dataConquista || new Date().toLocaleDateString('pt-BR'),
                }
              : b
          )
        : prev.badges;

      const novoXP = prev.xp + pontosEfetivos;
      const turmaId = prev.alunoSessao.turmaId;

      const turmasAtualizadas = prev.turmas.map((t) => {
        if (t.id !== turmaId) return t;
        nomeTurmaAtual = t.nomeCurto;
        const novoRadar = categoriaRisco
          ? {
              ...t.radarRiscos,
              [categoriaRisco]: Math.max(5, t.radarRiscos[categoriaRisco] - 1),
            }
          : t.radarRiscos;

        return {
          ...t,
          xpTurma: t.xpTurma + pontosEfetivos,
          modulosConcluidosPct: Math.min(100, t.modulosConcluidosPct + (jaConcluida ? 0 : 2)),
          placarSegurancaMedio: Math.min(100, t.placarSegurancaMedio + (jaConcluida ? 0 : 1)),
          radarRiscos: novoRadar,
          alunosAnonimosAmostra: t.alunosAnonimosAmostra.map((a) =>
            a.nick === prev.alunoSessao.nick ? { ...a, xp: novoXP } : a
          ),
        };
      });

      return {
        ...prev,
        xp: novoXP,
        fasesConcluidas: novasFases,
        badges: novasBadges,
        turmas: turmasAtualizadas,
      };
    });

    notificarXP(`+${pontosEfetivos} XP para a Turma ${nomeTurmaAtual} • Missão concluída!`);
  };

  const registrarAuditoriaAluno = (
    teveDados: boolean,
    tevePlagio: boolean,
    seguro: boolean
  ) => {
    setState((prev) => {
      const turmaId = prev.alunoSessao.turmaId;
      const turmasAtualizadas = prev.turmas.map((t) => {
        if (t.id !== turmaId) return t;
        return {
          ...t,
          dadosSensiveisProtegidos: teveDados
            ? t.dadosSensiveisProtegidos + 1
            : t.dadosSensiveisProtegidos,
          plagiosEvitados: tevePlagio ? t.plagiosEvitados + 1 : t.plagiosEvitados,
          taxaPromptsCorrigidos: seguro
            ? Math.min(100, t.taxaPromptsCorrigidos + 1)
            : t.taxaPromptsCorrigidos,
          radarRiscos: {
            ...t.radarRiscos,
            dadosPessoais: teveDados
              ? Math.min(60, t.radarRiscos.dadosPessoais + 1)
              : t.radarRiscos.dadosPessoais,
            terceirizacao: tevePlagio
              ? Math.min(40, t.radarRiscos.terceirizacao + 1)
              : t.radarRiscos.terceirizacao,
          },
          alunosAnonimosAmostra: t.alunosAnonimosAmostra.map((a) =>
            a.nick === prev.alunoSessao.nick && (teveDados || seguro)
              ? { ...a, promptsCorrigidos: a.promptsCorrigidos + 1 }
              : a
          ),
        };
      });

      return {
        ...prev,
        promptsSegurosCount: seguro
          ? prev.promptsSegurosCount + 1
          : prev.promptsSegurosCount,
        dadosProtegidosCount: teveDados
          ? prev.dadosProtegidosCount + 1
          : prev.dadosProtegidosCount,
        plagiosEvitadosCount: tevePlagio
          ? prev.plagiosEvitadosCount + 1
          : prev.plagiosEvitadosCount,
        turmas: turmasAtualizadas,
      };
    });
  };

  const registrarPurificacaoLocal = (
    categorias: CategoriaDadoInterceptado[],
    xpGanho = 25
  ) => {
    let nomeTurmaAtual = '9º Ano B';

    setState((prev) => {
      const turmaId = prev.alunoSessao.turmaId;
      const novoXP = prev.xp + xpGanho;
      const qtdBloqueios = Math.max(1, categorias.length);

      const turmasAtualizadas = prev.turmas.map((t) => {
        if (t.id !== turmaId) return t;
        nomeTurmaAtual = t.nomeCurto;
        return {
          ...t,
          xpTurma: t.xpTurma + xpGanho,
          dadosSensiveisProtegidos: t.dadosSensiveisProtegidos + qtdBloqueios,
          taxaPromptsCorrigidos: Math.min(100, t.taxaPromptsCorrigidos + 1),
          placarSegurancaMedio: Math.min(100, t.placarSegurancaMedio + 1),
          radarRiscos: {
            ...t.radarRiscos,
            dadosPessoais: Math.min(65, t.radarRiscos.dadosPessoais + 1),
          },
          alunosAnonimosAmostra: t.alunosAnonimosAmostra.map((a) =>
            a.nick === prev.alunoSessao.nick
              ? {
                  ...a,
                  xp: novoXP,
                  promptsCorrigidos: a.promptsCorrigidos + 1,
                }
              : a
          ),
        };
      });

      return {
        ...prev,
        xp: novoXP,
        promptsSegurosCount: prev.promptsSegurosCount + 1,
        dadosProtegidosCount: prev.dadosProtegidosCount + qtdBloqueios,
        badges: prev.badges.map((b) =>
          b.id === 'guardiao-dados'
            ? {
                ...b,
                desbloqueada: true,
                dataConquista:
                  b.dataConquista || new Date().toLocaleDateString('pt-BR'),
              }
            : b
        ),
        turmas: turmasAtualizadas,
      };
    });

    notificarXP(`+${xpGanho} XP para a Turma ${nomeTurmaAtual} • Prompt purificado localmente!`);
  };

  const criarTurma = (novaTurma: {
    nome: string;
    serie: string;
    faixa: FaixaEtaria;
    professorResponsavel?: string;
    disciplina?: string;
    modulosAtribuidos: string[];
  }): TurmaEscolar => {
    const sufixo = Math.random().toString(36).substring(2, 5).toUpperCase();
    const criada: TurmaEscolar = {
      id: `turma-${Date.now()}`,
      nomeCurto: novaTurma.nome.split('•')[0].trim(),
      nome: novaTurma.nome,
      disciplina: novaTurma.disciplina || 'Letramento Digital & IA',
      serie: novaTurma.serie,
      faixa: novaTurma.faixa,
      professorResponsavel:
        novaTurma.professorResponsavel || state.professorSessao.nome,
      codigoConvite: `GP-${sufixo}-2026`,
      totalAlunosAnonimos: 12,
      xpTurma: 1420,
      adesaoPercentual: 84,
      placarSegurancaMedio: 82,
      taxaPromptsCorrigidos: 92,
      taxaProtecaoGeolocalizacao: 85,
      plagiosEvitados: 10,
      dadosSensiveisProtegidos: 19,
      modulosConcluidosPct: 72,
      aderenciaBnccPct: 86,
      aderenciaPnedPct: 88,
      modulosAtribuidos:
        novaTurma.modulosAtribuidos.length > 0
          ? novaTurma.modulosAtribuidos
          : ['Vazamento de Dados', 'Verificação de Fontes'],
      moduloMaisDificil: 'Identificação de Deepfakes',
      evolucaoSemanal: [
        { semana: 'S1', placar: 62 },
        { semana: 'S2', placar: 69 },
        { semana: 'S3', placar: 76 },
        { semana: 'S4', placar: 82 },
      ],
      aprendizagensPorTema: [
        { tema: 'Privacidade', percentual: 84 },
        { tema: 'Fontes', percentual: 72 },
        { tema: 'Deepfake', percentual: 64 },
        { tema: 'Respeito', percentual: 82 },
      ],
      radarRiscos: {
        dadosPessoais: 36,
        checagemFontes: 25,
        deepfakes: 19,
        cyberbullying: 10,
        terceirizacao: 10,
      },
      habilidadesCurriculares:
        novaTurma.faixa === 'fundamental'
          ? HABILIDADES_FUNDAMENTAL
          : HABILIDADES_MEDIO,
      alunosAnonimosAmostra: [
        { nick: 'GuardiaoNovo01', avatarId: 'robo-guardiao', xp: 160, promptsCorrigidos: 4, online: true },
        { nick: 'FalcaoDigital', avatarId: 'falcao-cyber', xp: 140, promptsCorrigidos: 3 },
      ],
    };

    setState((prev) => ({
      ...prev,
      turmas: [...prev.turmas, criada],
    }));

    return criada;
  };

  const cadastrarProfessor = (prof: {
    nome: string;
    email: string;
    disciplina: string;
  }): ProfessorCadastro => {
    const novo: ProfessorCadastro = {
      id: `prof-${Date.now()}`,
      nome: prof.nome.trim(),
      email: prof.email.trim(),
      disciplina: prof.disciplina.trim() || 'Cultura Digital',
      turmasCount: 1,
      status: 'Ativo',
    };

    setState((prev) => ({
      ...prev,
      professores: [novo, ...prev.professores],
    }));

    return novo;
  };

  const atribuirModuloTurma = (turmaId: string, moduloNome: string) => {
    setState((prev) => ({
      ...prev,
      turmas: prev.turmas.map((t) =>
        t.id === turmaId && !t.modulosAtribuidos.includes(moduloNome)
          ? { ...t, modulosAtribuidos: [...t.modulosAtribuidos, moduloNome] }
          : t
      ),
    }));
  };

  const resetarDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  const turmaDoAluno =
    state.turmas.find((t) => t.id === state.alunoSessao.turmaId) ||
    state.turmas[5] ||
    state.turmas[0];

  const rankingLigaTurmas = [...state.turmas].sort((a, b) => b.xpTurma - a.xpTurma);
  const posicaoTurmaNaLiga =
    Math.max(
      1,
      rankingLigaTurmas.findIndex((t) => t.id === turmaDoAluno.id) + 1
    );

  const totalAlunosEscola = state.turmas.reduce(
    (acc, t) => acc + t.totalAlunosAnonimos,
    0
  );

  const nivelCalculado = Math.floor(state.xp / 80);

  return (
    <AppContext.Provider
      value={{
        ...state,
        setPerfil,
        setFaixaEtaria,
        toggleTema,
        iniciarSessaoAluno,
        iniciarSessaoProfessor,
        iniciarSessaoDirecao,
        adicionarXP,
        desbloquearBadge,
        concluirFase,
        registrarAuditoriaAluno,
        registrarPurificacaoLocal,
        criarTurma,
        cadastrarProfessor,
        atribuirModuloTurma,
        resetarDemo,
        turmaDoAluno,
        posicaoTurmaNaLiga,
        rankingLigaTurmas,
        totalAlunosEscola,
        nivelCalculado,
        ultimoEventoXP,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser utilizado dentro de um AppProvider');
  }
  return context;
};
