import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#06080f",
        panel: "#0f141f",
        line: "#233045",
        gold: "#f1b84b",
        mint: "#22c55e",
        danger: "#ef4444",
        ocean: "#38bdf8"
      },
      boxShadow: {
        premium: "0 22px 70px rgba(0,0,0,.35)"
      },
      fontFamily: {
        sans: ["Inter", "Arial", "Helvetica", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
