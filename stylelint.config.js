const kebabCaseOrBem = /^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?$/;

/** @type {import("stylelint").Config} */
export default {
	extends: ["stylelint-config-standard-scss", "stylelint-config-html/astro"],
	rules: {
		"font-family-no-missing-generic-family-keyword": [
			true,
			{ ignoreFontFamilies: ["Material Symbols Outlined"] },
		],
		"property-no-vendor-prefix": [true, { ignoreProperties: ["-webkit-text-size-adjust"] }],
		"selector-class-pattern": kebabCaseOrBem,
		"value-keyword-case": [
			"lower",
			{ camelCaseSvgKeywords: true, ignoreProperties: ["/^--font-/"] },
		],
	},
};
