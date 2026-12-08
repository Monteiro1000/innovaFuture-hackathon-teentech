import React from 'react';

export interface AvatarOption {
  id: string;
  nome: string;
  tag: string;
  accent: string;
}

export const STUDENT_AVATARS: AvatarOption[] = [
  { id: 'robo-guardiao', nome: 'Guardião Robô', tag: 'Defesa', accent: '#3CC7E8' },
  { id: 'falcao-cyber', nome: 'Falcão Cyber', tag: 'Visão', accent: '#9847EE' },
  { id: 'coruja-digital', nome: 'Coruja Digital', tag: 'Sabedoria', accent: '#AF81E9' },
  { id: 'raposa-pixel', nome: 'Raposa Pixel', tag: 'Astúcia', accent: '#3CC7E8' },
  { id: 'gato-quantico', nome: 'Gato Quântico', tag: 'Curioso', accent: '#9847EE' },
  { id: 'astro-ciano', nome: 'Astro Ciano', tag: 'Explorador', accent: '#3CC7E8' },
  { id: 'lince-tech', nome: 'Lince Tech', tag: 'Foco', accent: '#AF81E9' },
  { id: 'dragao-codigo', nome: 'Dragão Código', tag: 'Estratégia', accent: '#9847EE' },
];

export interface StudentAvatarProps {
  avatarId: string;
  size?: number;
  className?: string;
}

export const StudentAvatar: React.FC<StudentAvatarProps> = ({
  avatarId,
  size = 48,
  className = '',
}) => {
  const renderIllustration = () => {
    switch (avatarId) {
      case 'falcao-cyber':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            <circle cx="32" cy="34" r="22" fill="#9847EE" fillOpacity="0.25" />
            {/* Asas / penacho tech */}
            <path d="M14 26 L24 14 L32 20 L40 14 L50 26 L46 44 L32 52 L18 44 Z" fill="#AF81E9" />
            <path d="M18 28 L32 22 L46 28 L42 42 L32 48 L22 42 Z" fill="#3F2757" />
            {/* Visor ciano */}
            <path d="M20 29 H44 L40 36 H24 Z" fill="#3CC7E8" />
            <rect x="25" y="31" width="4" height="3" rx="1" fill="#3F2757" />
            <rect x="35" y="31" width="4" height="3" rx="1" fill="#3F2757" />
            {/* Bico geométrico */}
            <path d="M29 38 L32 45 L35 38 Z" fill="#D9CBE7" />
          </g>
        );

      case 'coruja-digital':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            <path d="M16 18 L24 24 H40 L48 18 L50 42 C50 49 42 53 32 53 C22 53 14 49 14 42 Z" fill="#9847EE" />
            <circle cx="24" cy="34" r="8" fill="#D9CBE7" />
            <circle cx="40" cy="34" r="8" fill="#D9CBE7" />
            <circle cx="24" cy="34" r="4.5" fill="#3F2757" />
            <circle cx="40" cy="34" r="4.5" fill="#3F2757" />
            <circle cx="25.5" cy="32.5" r="1.6" fill="#3CC7E8" />
            <circle cx="41.5" cy="32.5" r="1.6" fill="#3CC7E8" />
            <path d="M29 41 L32 46 L35 41 Z" fill="#3CC7E8" />
          </g>
        );

      case 'raposa-pixel':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            {/* Orelhas */}
            <path d="M14 14 L26 24 L16 32 Z" fill="#9847EE" />
            <path d="M50 14 L38 24 L48 32 Z" fill="#9847EE" />
            <path d="M17 18 L23 23 L18 28 Z" fill="#3CC7E8" />
            <path d="M47 18 L41 23 L46 28 Z" fill="#3CC7E8" />
            {/* Rosto */}
            <path d="M16 28 L32 20 L48 28 L44 45 L32 52 L20 45 Z" fill="#AF81E9" />
            <path d="M20 38 L32 52 L44 38 L32 42 Z" fill="#FFFFFF" />
            <rect x="23" y="31" width="5" height="5" rx="1.5" fill="#3F2757" />
            <rect x="36" y="31" width="5" height="5" rx="1.5" fill="#3F2757" />
            <circle cx="32" cy="43" r="2.6" fill="#3F2757" />
          </g>
        );

      case 'gato-quantico':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            <circle cx="32" cy="36" r="18" fill="#2A1840" stroke="#3CC7E8" strokeWidth="2" />
            <path d="M16 28 L18 14 L28 22 Z" fill="#9847EE" />
            <path d="M48 28 L46 14 L36 22 Z" fill="#9847EE" />
            <circle cx="32" cy="36" r="15" fill="#9847EE" />
            <ellipse cx="26" cy="34" rx="3" ry="4" fill="#3CC7E8" />
            <ellipse cx="38" cy="34" rx="3" ry="4" fill="#3CC7E8" />
            <path d="M29 41 Q32 44 35 41" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <line x1="12" y1="36" x2="20" y2="37" stroke="#D9CBE7" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="44" y1="37" x2="52" y2="36" stroke="#D9CBE7" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );

      case 'astro-ciano':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            <circle cx="15" cy="15" r="2" fill="#3CC7E8" />
            <circle cx="51" cy="18" r="1.5" fill="#D9CBE7" />
            {/* Capacete */}
            <circle cx="32" cy="34" r="19" fill="#D9CBE7" />
            <rect x="18" y="24" width="28" height="19" rx="9.5" fill="#3F2757" />
            <path d="M22 28 H32" stroke="#3CC7E8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="26" cy="35" r="2.4" fill="#3CC7E8" />
            <circle cx="38" cy="35" r="2.4" fill="#3CC7E8" />
            <path d="M29 39 Q32 41.5 35 39" stroke="#AF81E9" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Antena */}
            <line x1="32" y1="15" x2="32" y2="10" stroke="#9847EE" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="9" r="3" fill="#3CC7E8" />
          </g>
        );

      case 'lince-tech':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            <path d="M16 24 L20 11 L29 21 Z" fill="#3CC7E8" />
            <path d="M48 24 L44 11 L35 21 Z" fill="#3CC7E8" />
            <rect x="15" y="21" width="34" height="30" rx="13" fill="#AF81E9" />
            <rect x="20" y="28" width="24" height="10" rx="5" fill="#3F2757" />
            <circle cx="26" cy="33" r="2.6" fill="#3CC7E8" />
            <circle cx="38" cy="33" r="2.6" fill="#3CC7E8" />
            <path d="M27 43 L32 46 L37 43" stroke="#3F2757" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        );

      case 'dragao-codigo':
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            {/* Chifres */}
            <path d="M18 22 L12 12 L24 18 Z" fill="#3CC7E8" />
            <path d="M46 22 L52 12 L40 18 Z" fill="#3CC7E8" />
            {/* Escudo / Cabeça */}
            <path d="M17 22 H47 L50 38 L32 52 L14 38 Z" fill="#9847EE" />
            <path d="M22 27 H42 L43 36 L32 45 L21 36 Z" fill="#3F2757" />
            <rect x="24" y="30" width="5" height="4" rx="1" fill="#3CC7E8" />
            <rect x="35" y="30" width="5" height="4" rx="1" fill="#3CC7E8" />
            <path d="M28 39 H36" stroke="#D9CBE7" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );

      case 'robo-guardiao':
      default:
        return (
          <g>
            <rect width="64" height="64" rx="18" fill="#3F2757" />
            {/* Antena */}
            <line x1="32" y1="14" x2="32" y2="9" stroke="#3CC7E8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="8.5" r="3" fill="#3CC7E8" />
            {/* Cabeça inspirada no símbolo Guardian Prompt */}
            <rect x="14" y="16" width="36" height="34" rx="10" fill="#9847EE" stroke="#D9CBE7" strokeWidth="2.2" />
            <rect x="20" y="23" width="24" height="16" rx="5" fill="#3F2757" />
            <rect x="24" y="27" width="4.8" height="5.5" rx="1.4" fill="#3CC7E8" />
            <rect x="35.2" y="27" width="4.8" height="5.5" rx="1.4" fill="#3CC7E8" />
            <path d="M25 43 Q32 47 39 43" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {renderIllustration()}
    </svg>
  );
};

export function getAvatarMeta(avatarId: string): AvatarOption {
  return STUDENT_AVATARS.find((a) => a.id === avatarId) || STUDENT_AVATARS[0];
}
