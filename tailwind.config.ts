// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        game: {
          truth: "#2ecc71", // Зеленый для сотрудничества
          cheat: "#e74c3c", // Красный для обмана
          background: "#1a1a1a", // Темный фон как в видео
          accent: "#f1c40f", // Желтый для акцентов
        },
      },
    },
  },
  plugins: [],
};
export default config;
