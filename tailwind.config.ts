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
        navy: {
          DEFAULT: "#0A192F",
          light:   "#112240",
          lighter: "#1D3461",
        },
        "cyan-accent": "#64FFDA",
        "slate-pro":   "#8892B0",
        "slate-light": "#CCD6F6",
      },
    },
  },
  plugins: [],
};

export default config;