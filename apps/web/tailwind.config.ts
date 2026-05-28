import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ultrashop: {
          bg: "#050816",
          card: "#0B1025",
          neon: "#4F7CFF",
          accent: "#8B5CF6"
        }
      }
    }
  },
  plugins: []
};

export default config;
