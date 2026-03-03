import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        foreground: "#eef2ff",
        border: "#1f2937",
        card: "#0d1326",
        muted: "#94a3b8",
        primary: "#1dd1a1",
        accent: "#0f172a"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(3, 7, 18, 0.35)"
      },
      backgroundImage: {
        grid:
          "radial-gradient(circle at top, rgba(29, 209, 161, 0.12), transparent 28%), radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.15), transparent 24%)"
      }
    }
  },
  plugins: []
};

export default config;
