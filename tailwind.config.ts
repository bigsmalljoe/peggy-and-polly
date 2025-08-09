import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT:"#faf6f1", ink:"#171413", wash:"#efe7de" },
        accent: { rose:"#cfa5a0", sage:"#a9b2a2" }
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"]
      }
    }
  },
  plugins: []
};
export default config;
