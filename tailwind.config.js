/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        // Enhanced dark mode colors
        dark: {
          bg: {
            primary: "#0f172a", // slate-900
            secondary: "#1e293b", // slate-800
            tertiary: "#334155", // slate-700
          },
          text: {
            primary: "#f8fafc", // slate-50
            secondary: "#e2e8f0", // slate-200
            tertiary: "#94a3b8", // slate-400
          },
          border: {
            primary: "#334155", // slate-700
            secondary: "#475569", // slate-600
          },
        },
        // Light mode colors
        light: {
          bg: {
            primary: "#ffffff",
            secondary: "#f8fafc", // slate-50
            tertiary: "#f1f5f9", // slate-100
          },
          text: {
            primary: "#0f172a", // slate-900
            secondary: "#334155", // slate-700
            tertiary: "#64748b", // slate-500
          },
          border: {
            primary: "#e2e8f0", // slate-200
            secondary: "#cbd5e1", // slate-300
          },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      transitionDuration: {
        DEFAULT: "150ms",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "bounce-subtle": "bounceSubtle 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        bounceSubtle: {
          "0%, 20%, 50%, 80%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-10px)" },
          "60%": { transform: "translateY(-5px)" },
        },
      },
      boxShadow: {
        dark: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)",
        "dark-lg":
          "0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)",
      },
    },
  },
  plugins: [],
};
