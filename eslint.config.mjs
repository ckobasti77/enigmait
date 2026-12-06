import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "public/assets/fonts/**",
      ".claude/worktrees/**",
    ],
  },
  ...nextVitals,
  ...nextTypescript,
];

export default eslintConfig;
