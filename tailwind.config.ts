import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          950: "#0b1220",
        },
        brand: {
          DEFAULT: "#0f8bff",
          dark: "#0a6bcc",
        },
      },
    },
  },
  plugins: [],
};

export default config;
