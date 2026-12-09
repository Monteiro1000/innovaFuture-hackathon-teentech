import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        montserrat: ['Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        gp: {
          'roxo-escuro': 'var(--gp-roxo-escuro)',
          'roxo-profundo': 'var(--gp-roxo-profundo)',
          roxo: 'var(--gp-roxo)',
          lilas: 'var(--gp-lilas)',
          'lilas-claro': 'var(--gp-lilas-claro)',
          ciano: 'var(--gp-ciano)',
          branco: 'var(--gp-branco)',
          sucesso: 'var(--gp-sucesso)',
          atencao: 'var(--gp-atencao)',
          info: 'var(--gp-info)',
          sugestao: 'var(--gp-sugestao)',
        },
      },
      borderRadius: {
        'gp-sm': '8px',
        'gp-md': '12px',
        'gp-lg': '16px',
        'gp-xl': '24px',
      },
      boxShadow: {
        'gp-sm': '0 4px 14px rgba(63, 39, 87, 0.16)',
        'gp-md': '0 10px 28px rgba(63, 39, 87, 0.24)',
        'gp-lg': '0 18px 44px rgba(20, 11, 33, 0.42)',
        'gp-glow': '0 0 28px rgba(60, 199, 232, 0.36)',
        'gp-roxo-glow': '0 10px 32px rgba(152, 71, 238, 0.42)',
      },
    },
  },
  plugins: [],
} satisfies Config;
