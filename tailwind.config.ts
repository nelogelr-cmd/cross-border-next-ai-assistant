import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17212b",
        muted: "#66788a",
        line: "#d8e2ea",
        surface: "#f5f8fa",
        brand: "#1f6f78",
        accent: "#2f8f68"
      },
      boxShadow: {
        panel: "0 16px 36px rgba(23, 33, 43, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
