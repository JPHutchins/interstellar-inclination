import type { KnipConfig } from "knip";

const importStatements = (mdx: string): string => (mdx.match(/^import .+$/gm) ?? []).join("\n");

export default {
	entry: ["src/content/**/*.mdx", ".github/scripts/*.mjs", "tests/**/*.test.ts"],
	compilers: { mdx: importStatements },
	ignoreDependencies: ["@astrojs/check", "cspell"],
} satisfies KnipConfig;
