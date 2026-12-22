export const renderDiagrams = async (): Promise<void> => {
	const graphs = [...document.querySelectorAll<HTMLElement>(".mermaid")];
	if (graphs.length > 0) await render(graphs);
};

// Source: https://github.com/JuanM04/portfolio/blob/983b0ed0eabdac37bf8b7912d3e8128a443192b9/src/pages/docs/%5B...documentSlug%5D.astro#L74-L103
// From this comment: https://github.com/withastro/astro/issues/4433#issuecomment-1584019991
const render = async (graphs: readonly HTMLElement[]): Promise<void> => {
	const { default: mermaid } = await import("mermaid");
	mermaid.initialize({
		startOnLoad: false,
		fontFamily:
			"ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
		theme: "neutral",
	});

	const drawings = graphs.map(async (graph, index) => {
		const source = graph.querySelector<HTMLElement>(".mermaid-src")?.innerText;
		if (source)
			graph.innerHTML = (await mermaid.render(`mermaid-${String(index)}`, source)).svg;
	});
	for (const drawing of await Promise.allSettled(drawings))
		if (drawing.status === "rejected") console.error(drawing.reason);
};
