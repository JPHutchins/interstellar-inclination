import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import ts from "typescript-eslint";

export default defineConfig(
	globalIgnores(["dist/", ".astro/", ".venv/", ".camas/"]),
	js.configs.recommended,
	ts.configs.strictTypeChecked,
	ts.configs.stylisticTypeChecked,
	astro.configs["flat/recommended"],
	astro.configs["flat/jsx-a11y-strict"],
	{
		languageOptions: { parserOptions: { projectService: true } },
		rules: {
			eqeqeq: ["error", "always", { null: "ignore" }],
			"no-param-reassign": "error",
			"@typescript-eslint/consistent-type-definitions": "off",
			"@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
			"@typescript-eslint/no-floating-promises": [
				"error",
				{
					allowForKnownSafeCalls: [
						{ from: "package", package: "node:test", name: ["suite", "test"] },
					],
				},
			],
			"@typescript-eslint/prefer-nullish-coalescing": [
				"error",
				{ ignorePrimitives: { string: true } },
			],
			"@typescript-eslint/switch-exhaustiveness-check": [
				"error",
				{ considerDefaultExhaustiveForUnions: true },
			],
			"astro/jsx-a11y/no-noninteractive-tabindex": ["error", { roles: ["region"] }],
		},
	},
	{ files: ["**/*.{js,mjs,astro}", "**/*.astro/*.ts"], extends: [ts.configs.disableTypeChecked] },
	{
		files: [".github/scripts/*.mjs"],
		languageOptions: {
			globals: {
				console: "readonly",
				fetch: "readonly",
				process: "readonly",
				URL: "readonly",
			},
		},
	},
);
