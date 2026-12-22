/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        fluent: {
          bg: "#0B0F19",
          card: "#131B2E",
          cardHover: "#1A253F",
          border: "#263554",
          borderGlow: "#00E5FF",
          primary: "#0078D4",
          primaryHover: "#106EBE",
          accentCyan: "#00F0FF",
          accentPurple: "#8B5CF6",
          accentAmber: "#F59E0B",
          textPrimary: "#F8FAFC",
          textSecondary: "#94A3B8",
          textMuted: "#64748B",
        },
      },
      boxShadow: {
        fluent: "0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 0 15px 0 rgba(0, 120, 212, 0.15)",
        glowCyan: "0 0 25px -5px rgba(0, 240, 255, 0.4)",
        glowPurple: "0 0 25px -5px rgba(139, 92, 246, 0.4)",
        glowCard: "0 0 30px -5px rgba(0, 120, 212, 0.25)",
      },
      animation: {
        shimmer: "shimmer 2.5s infinite linear",
        spinSlow: "spin 12s linear infinite",
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.03)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};
