import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        night: {
          950: "#050816",
          900: "#070a18",
          850: "#0b1022",
          800: "#111827"
        },
        civic: {
          50: "#effdf7",
          100: "#d9f9ec",
          400: "#34d399",
          500: "#10b981",
          700: "#047857"
        },
        signal: {
          amber: "#f59e0b",
          rose: "#e11d48",
          sky: "#0284c7"
        }
      },
      boxShadow: {
        soft: "0 16px 45px rgba(15, 23, 42, 0.10)",
        glow: "0 24px 70px rgba(34, 211, 238, 0.18)",
        violet: "0 24px 70px rgba(139, 92, 246, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
