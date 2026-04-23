import js from "@eslint/js";
import tsEslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";

/**
 * @type {import("eslint").Linter.Config}
 */
export const nodeConfig = tsEslint.config(
  js.configs.recommended,
  tsEslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        {
          prefer: "type-imports",
          fixStyle: "separate-type-imports",
        },
      ],
      "no-console": ["warn", { allow: ["error", "warn", "info"] }],
    },
  },
  prettierConfig
);

export default nodeConfig;
