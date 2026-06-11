/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Couleur principale — Violet HR-Skills ──────────────
        primary: {
          50:  '#EEEDFE',
          100: '#CECBF6',
          200: '#AFA9EC',
          300: '#9088E5',
          400: '#7F77DD',
          500: '#6B63D4',
          600: '#534AB7',
          700: '#443B99',
          800: '#3C3489',
          900: '#26215C',
          DEFAULT: '#534AB7',
        },
        // ── Accent — Orange HR-Skills ──────────────────────────
        accent: {
          50:  '#FEF0E4',
          100: '#FBCFA0',
          300: '#F5A35A',
          500: '#E87722',
          700: '#B85A14',
          900: '#7A3A0A',
          DEFAULT: '#E87722',
        },
        // ── Bleu HR-Skills ─────────────────────────────────────
        hrblue: {
          50:  '#E8EEF7',
          100: '#B5CBEA',
          600: '#1B3A6B',
          800: '#0D2B5E',
          DEFAULT: '#1B3A6B',
        },
        // ── Statuts sémantiques ────────────────────────────────
        success: {
          50:  '#E1F5EE',
          100: '#9FE1CB',
          500: '#1D9E75',
          700: '#0F6E56',
          DEFAULT: '#0F6E56',
        },
        warning: {
          50:  '#FAEEDA',
          500: '#E87722',
          DEFAULT: '#E87722',
        },
        danger: {
          50:  '#FCEBEB',
          100: '#F7C1C1',
          500: '#E24B4A',
          700: '#A32D2D',
          DEFAULT: '#A32D2D',
        },
        // ── Neutres ────────────────────────────────────────────
        surface: '#F4F6FA',
        border:  '#E2E5EE',
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
        xl: '16px',
      },

      boxShadow: {
        card: '0 1px 3px 0 rgba(83, 74, 183, 0.08)',
        modal: '0 8px 32px 0 rgba(83, 74, 183, 0.15)',
      },
    },
  },
  plugins: [],
}