import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        crisp: "#F8F9FA",
        slate: "#1E293B",
        // Brand
        electric: "#2563EB",
        violet: "#7C3AED",
        // Status
        mint: "#10B981",
        cyber: "#FBBF24",
        danger: "#EF4444",
        sky: "#0EA5E9",
        // Text
        ink: "#111827",
        muted: "#6B7280",
        faint: "#9CA3AF",
        // Surfaces
        hover: "#F3F4F6",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
        "gradient-secondary": "linear-gradient(135deg, #2563EB 0%, #10B981 100%)",
        "gradient-premium": "linear-gradient(135deg, #7C3AED 0%, #2563EB 50%, #10B981 100%)",
      },
      borderRadius: {
        btn: "12px",
        card: "18px",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(17, 24, 39, 0.06)",
        elevated: "0 12px 32px rgba(17, 24, 39, 0.10)",
        glow: "0 0 40px rgba(37, 99, 235, 0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
