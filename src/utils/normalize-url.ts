export const normalizeUrl = (raw: string): string => {
	const url = URL.parse(raw);
	return url === null ? raw : `https://${apexHost(url)}${withoutTrailingSlash(url.pathname)}`;
};

const apexHost = ({ hostname, port }: URL): string =>
	hostname.replace(/^www\./, "") +
	(port === "" || port === "80" || port === "443" ? "" : `:${port}`);

const withoutTrailingSlash = (pathname: string): string => pathname.replace(/\/+$/, "") || "/";
