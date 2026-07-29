import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    ".data/**",
    "node_modules/**",
    "coverage/**",
    "references/**",
    "source-assets/**",
    "public/images/generated/**",
    "public/images/brand/**"
  ])
]);
