/**
 * Configuração customizada do Tailwind CSS (Play CDN).
 * Define paleta de cores institucional e famílias tipográficas do blueprint.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        obsidian: '#121210',
        umber: '#4A362F',
        stone: '#978F84',
        sand: '#B7AE8F',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
};
