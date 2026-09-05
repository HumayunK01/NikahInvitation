import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#FAF6F4",
          100: "#F4EBE6",
          200: "#EADBD3",
          300: "#DEBFA5",
          400: "#CB9F8F",
          500: "#B87F6F",
        },
        champagne: {
          50: "#FAF8F5",
          100: "#F5EFE6",
          200: "#EBDDCB",
          300: "#DBC5A8",
        },
        gold: {
          light: "#DFCA9B",
          DEFAULT: "#B59560",
          dark: "#8C6F3D",
        },
        espresso: {
          DEFAULT: "#342621",
          light: "#4E3A33",
          muted: "#755F56",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Montserrat", "sans-serif"],
        arabic: ["ArabicCustom", "DecoType Thuluth", "var(--font-arabic)", "serif"],
        orangeAvenue: ["var(--font-orange-avenue)", "OrangeAvenue", "var(--font-serif)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
