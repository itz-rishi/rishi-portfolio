const { chromium } = require("playwright-core"),
	sharp = require("sharp");
const fs = require("node:fs");
fs.mkdirSync(".pdf", { recursive: true });
(async () => {
	const b = await chromium.launch({ channel: "chrome" });
	try {
		for (const width of [1440, 390]) {
			const p = await b.newPage({
				viewport: { width, height: width === 1440 ? 900 : 844 },
			});
			p.on("pageerror", console.error);
			await p.goto("http://127.0.0.1:" + (process.argv[2] || 3201));
			const snap = async (id) => {
				const data = await p.screenshot({
					path: ".pdf/" + width + id + ".png",
				});
				await sharp(data)
					.resize(width === 390 ? 160 : 320)
					.toFile(".pdf/v" + width + id + ".png");
			};
			await p.waitForSelector(".frame", { state: "attached" });
			for (const [id, ms] of [
				["start", 970],
				["name", 600],
				["role", 690],
				["hero", 1200],
			]) {
				await p.waitForTimeout(ms);
				await snap(id);
			}
			for (const id of ["work", "experience", "about", "contact"]) {
				await p.evaluate(
					(id) => window.scrollTo(0, document.getElementById(id).offsetTop),
					id,
				);
				await p.waitForTimeout(1600);
				await snap(id);
				console.log(
					id,
					await p.evaluate(() => [
						scrollY,
						document.body.scrollWidth,
						document.querySelector("nav [aria-current]")?.textContent,
					]),
				);
			}
			await p.close();
		}
	} finally {
		await b.close();
	}
})();
