import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FFFEF5",
          100: "#FFF9E5",
          200: "#FFF0BF",
          300: "#FFE699",
          400: "#FFD54F",
          500: "#FFD700",
          600: "#E6C200",
          700: "#BFA000",
          800: "#997F00",
          900: "#735F00",
        },
        base: {
          blue: "#0052FF",
          dark: "#0A0B0D",
        },
      },
    },
  },
  plugins: [],
};

export default config;
