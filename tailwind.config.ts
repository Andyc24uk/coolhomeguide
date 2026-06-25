import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#fff8ed",
        cream: "#f7ead7",
        coral: "#e56f58",
        terracotta: "#b8553d",
        amber: "#f2a84a",
        ink: "#17202a",
        mist: "#e8ddd0",
        sage: "#6f8d78",
        slate: "#586f7c",
        teal: "#6f9692",
        comfort: "#eef3ef",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(82, 45, 27, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
