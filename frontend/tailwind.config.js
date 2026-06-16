/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#10b981", // Emerald
          dark: "#047857",
          light: "#34d399",
          glow: "rgba(16, 185, 129, 0.15)",
        },
        accent: {
          blue: "#3b82f6",
          cyan: "#06b6d4",
          gold: "#f59e0b",
        },
        dark: {
          DEFAULT: "#030712",
          lighter: "#0b0f19",
          card: "rgba(11, 15, 25, 0.65)",
          border: "rgba(255, 255, 255, 0.08)",
        },
        light: {
          bg: "#f8fafc",
          card: "rgba(255, 255, 255, 0.75)",
          border: "rgba(15, 23, 42, 0.08)",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-medium': 'floatMedium 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(-1.5deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(1)' },
          '50%': { opacity: 0.6, transform: 'scale(1.05)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
