export const url =
	process.env.SITE_URL ||
	(
		"https://" + (process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000")
	).replace("https://localhost", "http://localhost");
