/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F05A28",
          "orange-light": "#FF8A4C",
          navy: "#1F2A44",
          "navy-deep": "#141C2F",
          gray: "#6B7280",
        },
      },
      fontFamily: {
        display: ['Poppins', 'Montserrat', 'system-ui', 'sans-serif'],
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(20,28,47,0.92) 0%, rgba(31,42,68,0.7) 60%, rgba(240,90,40,0.35) 100%)',
        'navy-gradient': 'linear-gradient(180deg, #1F2A44 0%, #141C2F 100%)',
        'orange-gradient': 'linear-gradient(135deg, #F05A28 0%, #FF8A4C 100%)',
      },
      boxShadow: {
        glow: '0 20px 60px -20px rgba(240,90,40,0.5)',
        card: '0 10px 40px -10px rgba(31,42,68,0.25)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
