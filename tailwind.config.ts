import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        mute: "#5c564c",
        line: "#e5dfd3",
        paper: "#faf7f0",
        cream: "#f7f3ea",
        sand: "#ebe4d6",
        orange: "#ff8933",
        "orange-soft": "#ffa666",
        blue: "#3b82f6",
        "blue-soft": "#dbeafe",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter Tight"', "Inter", "system-ui", "sans-serif"],
        mono: ['"Martian Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: {
        pill: "999px",
        card: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
