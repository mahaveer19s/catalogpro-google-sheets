import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1220",
        cloud: "#f7f8fb",
        brand: {
          50: "#eef8ff",
          100: "#d8efff",
          500: "#1677ff",
          600: "#0d5fde",
          900: "#092654"
        },
        accent: "#15c8a8"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(11, 18, 32, 0.14)",
        glow: "0 0 0 1px rgba(22, 119, 255, 0.18), 0 18px 60px rgba(22, 119, 255, 0.18)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
