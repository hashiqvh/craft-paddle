import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f0f0f",
        mute: "#5c5c5c",
        line: "#e6e6e6",
        paper: "#fafafa",
        blue: "#2f5bff",
        "blue-soft": "#dbe4ff",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter Tight"', "Inter", "system-ui", "sans-serif"],
        mono: ['"Martian Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        hard: "4px 4px 0 0 #2f5bff",
        "hard-gray": "4px 4px 0 0 #d4d4d4",
        "hard-ink": "4px 4px 0 0 #0f0f0f",
      },
    },
  },
  plugins: [],
};

export default config;
