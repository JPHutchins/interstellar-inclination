export const formatRatio = (ratio: number | null): string => {
	if (ratio === null) return "—";
	if (ratio === 1) return "1.00×";
	if (ratio >= 10) return `${String(Math.round(ratio))}×`;
	return `${ratio.toFixed(ratio >= 1 ? 1 : 2)}×`;
};

// green (<1) → red (>1), intensity on a log scale so the wide range stays
// legible; baseline (=1) and missing cells stay uncolored.
export const ratioColor = (ratio: number | null): string => {
	if (ratio === null || ratio === 1) return "";
	const magnitude = Math.min(1, Math.abs(Math.log10(ratio)) / 1.6);
	const alpha = (0.12 + 0.4 * magnitude).toFixed(3);
	return ratio < 1 ? `rgba(80,170,110,${alpha})` : `rgba(210,80,80,${alpha})`;
};
