/**** Tailwind Config ****/
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        glass: 'var(--glass)',
        neon: 'var(--neon)',
        accent: 'var(--accent)'
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0,245,255,0.35)',
        'neon-sm': '0 0 10px rgba(0,245,255,0.3)',
        'accent': '0 0 16px rgba(255,107,107,0.35)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        blink: {
          '0%, 100%': { opacity: 0.3 },
          '50%': { opacity: 0.8 }
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        blink: 'blink 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: [
    function({ addUtilities }){
      const newUtils = {
        '.will-change-transform': { willChange: 'transform' },
        '.layer-base': { zIndex: '0' },
        '.layer-1': { zIndex: '1' },
        '.layer-2': { zIndex: '2' },
        '.layer-3': { zIndex: '3' },
        '.text-gradient': {
          backgroundImage: 'linear-gradient(135deg,#00f5ff 0%, #7cf9ff 50%, #00f5ff 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent'
        }
      }
      addUtilities(newUtils)
    }
  ]
}
