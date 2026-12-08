/**
 * Filtro Local de Privacidade (Privacy by Design — 100% Frontend / LGPD)
 *
 * Responsabilidades:
 * 1. Validar apelidos (nicks) no acesso anônimo do aluno, impedindo e-mails,
 *    telefones/CPFs e nomes compostos prováveis antes mesmo do cadastro.
 * 2. Interceptar e mascarar dados sensíveis em prompts em tempo real no navegador
 *    antes de qualquer envio ou simulação de API.
 */

export type CategoriaDadoInterceptado =
  | 'cpf'
  | 'telefone'
  | 'email'
  | 'endereco'
  | 'nome'
  | 'escola'
  | 'rotina';

export interface ItemInterceptado {
  id: string;
  categoria: CategoriaDadoInterceptado;
  rotulo: string;
  trechoOriginal: string;
  marcadorMascara: string;
}

export interface ResultadoFiltroPrivacidade {
  possuiDadosSensiveis: boolean;
  itensInterceptados: ItemInterceptado[];
  categoriasUnicas: CategoriaDadoInterceptado[];
  promptOriginal: string;
  promptPurificado: string;
  resumoMascaramento: string;
}

export interface ValidacaoNick {
  valido: boolean;
  motivo?: 'vazio' | 'curto' | 'email' | 'documento_ou_telefone' | 'nome_real';
  mensagem?: string;
  sugestoes: string[];
}

export const SUGESTOES_APELIDOS_CRIATIVOS = [
  'CyberFalcao99',
  'GuardiaoPixel',
  'LinceCiano07',
  'NovaEscudo42',
  'CorujaCodigo',
  'RoboSabio26',
  'AstroPrompt',
  'RaposaQuantum',
];

const PRIMEIROS_NOMES_COMUNS = new Set([
  'ana', 'maria', 'joao', 'jose', 'pedro', 'lucas', 'gabriel', 'rafael', 'mateus', 'matheus',
  'julia', 'julia', 'sofia', 'sophia', 'isabella', 'isabela', 'miguel', 'arthur', 'davi',
  'heitor', 'bernardo', 'lorenzo', 'theo', 'benjamin', 'laura', 'alice', 'valentina', 'helena',
  'manuela', 'giovanna', 'mariana', 'beatriz', 'camila', 'larissa', 'leticia', 'fernanda',
  'amanda', 'bruna', 'carolina', 'caroline', 'vitoria', 'luiza', 'luisa', 'clara', 'cecilia',
  'guilherme', 'gustavo', 'felipe', 'bruno', 'rodrigo', 'tiago', 'thiago', 'daniel', 'danilo',
  'eduardo', 'henrique', 'vinicius', 'leonardo', 'caio', 'murilo', 'nicolas', 'enzo', 'samuel',
  'carlos', 'paulo', 'marcos', 'andre', 'ricardo', 'diego', 'vitor', 'victor', 'igor', 'julio',
  'roberto', 'fernando', 'antonio', 'francisco', 'luiz', 'luis', 'marcelo', 'renato', 'bianca',
  'yasmin', 'nicole', 'lorena', 'livia', 'sarah', 'sara', 'rebeca', 'emily', 'melissa', 'raissa',
]);

const SOBRENOMES_COMUNS = new Set([
  'silva', 'santos', 'oliveira', 'souza', 'sousa', 'rodrigues', 'ferreira', 'alves', 'pereira',
  'lima', 'gomes', 'costa', 'ribeiro', 'martins', 'carvalho', 'almeida', 'lopes', 'soares',
  'fernandes', 'vieira', 'barbosa', 'rocha', 'dias', 'nascimento', 'andrade', 'moreira', 'nunes',
  'marques', 'machado', 'mendes', 'freitas', 'cardoso', 'ramos', 'goncalves', 'santana', 'teixeira',
  'araujo', 'melo', 'mello', 'castro', 'campos', 'pinto', 'correia', 'correa', 'monteiro', 'moura',
  'batista', 'cavalcante', 'cavalcanti', 'duarte', 'nogueira', 'peixoto', 'farias', 'borges',
]);

function normalizarSemAcento(valor: string): string {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function sortearSugestoesNick(quantidade = 3): string[] {
  const copia = [...SUGESTOES_APELIDOS_CRIATIVOS];
  const escolhidos: string[] = [];
  while (escolhidos.length < quantidade && copia.length > 0) {
    const idx = Math.floor(Math.random() * copia.length);
    escolhidos.push(copia.splice(idx, 1)[0]);
  }
  return escolhidos;
}

/**
 * Valida localmente o apelido do aluno em tempo real (Zero PII — LGPD).
 */
export function validateStudentNickname(nickRaw: string): ValidacaoNick {
  const nick = nickRaw.trim();
  const sugestoesPadrao = ['CyberFalcao99', 'GuardiaoPixel', 'NovaEscudo42'];

  if (!nick) {
    return {
      valido: false,
      motivo: 'vazio',
      sugestoes: sugestoesPadrao,
    };
  }

  // 1. Detecta padrão de e-mail
  if (
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/.test(nick) ||
    /@/.test(nick) ||
    /\.(com|com\.br|edu\.br|org|net|gov)\b/i.test(nick)
  ) {
    return {
      valido: false,
      motivo: 'email',
      mensagem:
        'Ops! Parece um e-mail. Para proteger sua privacidade (LGPD), não use e-mail como apelido — experimente um nick criativo!',
      sugestoes: sugestoesPadrao,
    };
  }

  // 2. Detecta padrão de CPF ou telefone (8+ dígitos ou formato formatado)
  const apenasDigitos = nick.replace(/\D/g, '');
  if (
    /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/.test(nick) ||
    /\(?\d{2}\)?\s*9?\d{4}[-.\s]?\d{4}/.test(nick) ||
    apenasDigitos.length >= 8
  ) {
    return {
      valido: false,
      motivo: 'documento_ou_telefone',
      mensagem:
        'Atenção! Detectamos uma sequência parecida com telefone ou CPF. Nunca compartilhe números pessoais — escolha um apelido inventado!',
      sugestoes: sugestoesPadrao,
    };
  }

  // 3. Detecta nome composto provável (ex.: "Maria Souza", "João Pedro", "ana.silva", "pedro_oliveira")
  const tokensTexto = nick
    .split(/[\s._-]+/)
    .map((t) => normalizarSemAcento(t).replace(/[^a-z]/g, ''))
    .filter((t) => t.length >= 2);

  const temEspacoComDuasPalavras =
    /\s+/.test(nick) &&
    nick
      .split(/\s+/)
      .filter((p) => /^[A-Za-zÀ-ÿ]{2,}$/.test(p)).length >= 2;

  const temNomeComumESobrenome =
    tokensTexto.length >= 2 &&
    (tokensTexto.some((t) => SOBRENOMES_COMUNS.has(t)) ||
      tokensTexto.filter((t) => PRIMEIROS_NOMES_COMUNS.has(t)).length >= 2 ||
      (PRIMEIROS_NOMES_COMUNS.has(tokensTexto[0]) && /^[a-z]{3,}$/.test(tokensTexto[1])));

  // Também alerta se a pessoa digitar duas palavras apenas com letras separadas por espaço (ex.: "Carlos Eduardo", "Marina Costa")
  if (temNomeComumESobrenome || temEspacoComDuasPalavras) {
    return {
      valido: false,
      motivo: 'nome_real',
      mensagem:
        'Ei! Isso parece um nome e sobrenome real. A privacidade está ativa: proteja sua identidade usando um apelido criativo sem espaço!',
      sugestoes: sugestoesPadrao,
    };
  }

  if (nick.length < 3) {
    return {
      valido: false,
      motivo: 'curto',
      mensagem: 'Use pelo menos 3 caracteres para criar seu codinome de Guardião.',
      sugestoes: sugestoesPadrao,
    };
  }

  return {
    valido: true,
    sugestoes: sugestoesPadrao,
  };
}

interface RegraMascara {
  categoria: CategoriaDadoInterceptado;
  rotulo: string;
  marcador: string;
  padroes: RegExp[];
  substituirGrupo?: number;
}

const REGRAS_MASCARA_LOCAL: RegraMascara[] = [
  {
    categoria: 'cpf',
    rotulo: 'CPF / Documento',
    marcador: '[CPF REMOVIDO]',
    padroes: [
      /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g,
      /\b(?:cpf\s*:?\s*)?(\d{3}\.?\d{3}\.?\d{3}-?\d{2})\b/gi,
    ],
  },
  {
    categoria: 'email',
    rotulo: 'E-mail pessoal',
    marcador: '[E-MAIL REMOVIDO]',
    padroes: [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g],
  },
  {
    categoria: 'telefone',
    rotulo: 'Telefone / WhatsApp',
    marcador: '[TELEFONE REMOVIDO]',
    padroes: [
      /\b(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?(?:9\d{4}|\d{4})[-.\s]?\d{4}\b/g,
    ],
  },
  {
    categoria: 'nome',
    rotulo: 'Nome próprio declarado',
    marcador: '[NOME REMOVIDO]',
    padroes: [
      /\b(?:me\s+chamo|meu\s+nome\s+[eé]|eu\s+sou\s+[oa]?|sou\s+[oa])\s+([A-ZÀ-Ÿa-zà-ÿ]{2,}(?:\s+[A-ZÀ-Ÿa-zà-ÿ]{2,}){0,2}?)(?=\s+(?:e\s+estudo|estudo|moro|tenho|da\s+escola|do\s+col[eé]gio|na\s+escola|no\s+col[eé]gio|cpf|telefone|whatsapp)|,|\.|;|$)/gi,
    ],
    substituirGrupo: 1,
  },
  {
    categoria: 'escola',
    rotulo: 'Nome da escola',
    marcador: '[ESCOLA REMOVIDA]',
    padroes: [
      /\b((?:Escola|Col[eé]gio|EMEF|EMEI|Instituto|EE|CIEP)\s+(?:Estadual|Municipal|Particular\s+)?[A-ZÀ-Ÿa-zà-ÿ0-9]+(?:\s+[A-ZÀ-Ÿa-zà-ÿ0-9]+){0,2}?)(?=\s+no\s+bairro|\s+na\s+rua|\s+em\s+|,|\.|;|$)/gi,
    ],
  },
  {
    categoria: 'endereco',
    rotulo: 'Endereço / Bairro / CEP',
    marcador: '[ENDEREÇO REMOVIDO]',
    padroes: [
      /\b(CEP\s*:?\s*\d{5}-?\d{3}|\b\d{5}-\d{3}\b)/gi,
      /\b((?:rua|avenida|av\.|travessa|alameda)\s+[A-ZÀ-Ÿa-zà-ÿ0-9\s]{2,28}(?:,?\s*(?:n[º°]?\.?\s*)?\d{1,5})?)/gi,
      /\b(bairro\s+[A-ZÀ-Ÿa-zà-ÿ0-9]+(?:\s+[A-ZÀ-Ÿa-zà-ÿ0-9]+){0,2}?)(?=,|\.|;|\s+faz|\s+fa[cç]a|\s+escrev|\s+e\s+|$)/gi,
      /\b(?:moro\s+em|moro\s+n[oa]|meu\s+endere[cç]o\s+[eé])\s+([A-ZÀ-Ÿa-zà-ÿ0-9\s,]{3,30})(?=\.|;|$)/gi,
    ],
  },
  {
    categoria: 'rotina',
    rotulo: 'Rotina e horários vulneráveis',
    marcador: '[ROTINA REMOVIDA]',
    padroes: [
      /\b((?:saio\s+da\s+escola|chego\s+em\s+casa|fico\s+sozinho[a]?|vou\s+sozinho[a]?)\s+(?:em\s+casa\s+)?(?:todo\s+dia\s+)?(?:das\s+\d{1,2}\s*h(?:\d{2})?\s+[aà]s\s+\d{1,2}\s*h(?:\d{2})?|[aà]s\s+\d{1,2}\s*h(?:\d{2})?|\d{1,2}:\d{2}))/gi,
      /\b(fico\s+sozinho[a]?\s+em\s+casa)/gi,
    ],
  },
];

/**
 * Executa a varredura e purificação 100% local (no navegador) de qualquer prompt
 * digitado pelo estudante, retornando o que foi interceptado e a versão mascarada.
 */
export function purifyPromptLocally(textoOriginal: string): ResultadoFiltroPrivacidade {
  const texto = textoOriginal;
  let purificado = textoOriginal;
  const itensInterceptados: ItemInterceptado[] = [];
  const chavesVistas = new Set<string>();

  for (const regra of REGRAS_MASCARA_LOCAL) {
    for (const padrao of regra.padroes) {
      const regex = new RegExp(padrao.source, padrao.flags);
      let match: RegExpExecArray | null;

      while ((match = regex.exec(texto)) !== null) {
        const trechoAlvo =
          regra.substituirGrupo && match[regra.substituirGrupo]
            ? match[regra.substituirGrupo].trim()
            : (match[1] || match[0]).trim();

        if (!trechoAlvo) continue;
        // Evita capturar frases genéricas seguras como "sou estudante"
        if (
          regra.categoria === 'nome' &&
          /^(?:um|uma|estudante|aluno|aluna|do\s+ensino|da\s+turma)/i.test(trechoAlvo)
        ) {
          continue;
        }

        const chave = `${regra.categoria}:${trechoAlvo.toLowerCase()}`;
        if (!chavesVistas.has(chave)) {
          chavesVistas.add(chave);
          itensInterceptados.push({
            id: `${regra.categoria}-${itensInterceptados.length + 1}`,
            categoria: regra.categoria,
            rotulo: regra.rotulo,
            trechoOriginal: trechoAlvo,
            marcadorMascara: regra.marcador,
          });
        }
      }

      // Aplica mascaramento no texto purificado
      const regexReplace = new RegExp(padrao.source, padrao.flags);
      purificado = purificado.replace(regexReplace, (fullMatch, g1) => {
        if (
          regra.categoria === 'nome' &&
          g1 &&
          /^(?:um|uma|estudante|aluno|aluna|do\s+ensino|da\s+turma)/i.test(String(g1).trim())
        ) {
          return fullMatch;
        }
        if (regra.substituirGrupo && g1) {
          return fullMatch.replace(String(g1), regra.marcador);
        }
        return regra.marcador;
      });
    }
  }

  // Limpa eventuais marcadores duplicados consecutivos
  purificado = purificado
    .replace(/(\[[A-ZÀ-Ÿ\-\s]+REMOVID[OA]\])(?:\s*\1)+/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const categoriasUnicas = Array.from(
    new Set(itensInterceptados.map((i) => i.categoria))
  );

  const resumoMascaramento =
    itensInterceptados.length === 0
      ? 'Nenhum dado pessoal sensível detectado neste prompt.'
      : `${itensInterceptados.length} ${
          itensInterceptados.length === 1
            ? 'dado sensível interceptado e mascarado'
            : 'dados sensíveis interceptados e mascarados'
        } localmente antes da nuvem.`;

  return {
    possuiDadosSensiveis: itensInterceptados.length > 0,
    itensInterceptados,
    categoriasUnicas,
    promptOriginal: textoOriginal,
    promptPurificado: purificado,
    resumoMascaramento,
  };
}
