export const requireSite = (site: URL | undefined): URL => {
	if (site === undefined) throw new Error("`site` must be set in the Astro config");
	return site;
};
