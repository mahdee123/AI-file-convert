import nextConfig from "eslint-config-next";

const customIgnores = {
  ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "dist/**"],
};

const config = [customIgnores, ...nextConfig];

export default config;
