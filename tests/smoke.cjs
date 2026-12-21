const assert = require("node:assert/strict");
const port = Number(process.argv[2] || 3202);
assert(Number.isInteger(port) && port > 0 && port <= 65535);
const base = "http://127.0.0.1:" + port;
require("node:fs").mkdirSync(".pdf", { recursive: true });
const { chromium } = require("playwright-core");
(async () => {
	const b = await chromium.launch({ channel: "chrome", headless: true });
	try {
		for (const width of [1440, 390, 768, 320]) {
			const p = await b.newPage({
				viewport: { width, height: width === 1440 ? 900 : 844 },
				reducedMotion: width === 320 ? "reduce" : "no-preference",
			});
			p.on("pageerror", console.error);
			await p.goto(base);
			await p.waitForTimeout(3450);
			console.log(
				width,
				await p.evaluate(() => [
					document.body.scrollWidth,
					...[...document.querySelectorAll("h2,.backtype")]
						.filter((x) => x.scrollWidth > x.clientWidth + 1)
						.map((x) => x.textContent),
				]),
			);
			await p.screenshot({ path: ".pdf/" + width + ".png" });
			if (width < 761) await p.click(".menu");
			await p.click('nav a[href="#work"]');
			await p.waitForTimeout(1200);
			console.log(
				p.url(),
				await p.locator("#work").evaluate((x) => x.getBoundingClientRect().top),
			);
			await p.locator("article summary").first().click({ timeout: 3000 });
			const input = p.locator(".shell input");
			await input.fill("pro");
			await input.press("Tab");
			assert.equal(await input.inputValue(), "projects");
			await input.press("Enter");
			await input.press("ArrowUp");
			assert.equal(await input.inputValue(), "projects");
			// Never submit a deliverable message during smoke tests.
			const invalid = await p.request.post(base + "/api/contact", { data: {} });
			assert.equal(invalid.status(), 400);
			assert.equal(await p.evaluate(() => document.body.scrollWidth), width);
			for (const anchor of await p.locator(".project-source").all()) {
				const href = await anchor.getAttribute("href");
				assert.match(href, /^https:\/\/github\.com\/itz-rishi\//);
			}
			for (const cmd of "help whoami about skills projects experience education certifications github linkedin contact resume clear unknown".split(
				" ",
			)) {
				await input.fill(cmd);
				await input.press("Enter");
			}
			if (!(await p.locator(".shell").innerText()).includes("Unknown command"))
				throw Error("terminal");
			await p.locator("nav").evaluate((n) =>
				Promise.all(
					[...n.querySelectorAll("a")].map((a) => {
						if (!document.querySelector(a.hash)) throw Error(a.hash);
					}),
				),
			);
			if (!(await p.request.get(base + "/documents/Rishi-Mathur.pdf")).ok())
				throw Error("pdf");
			await p.close();
		}
	} finally {
		await b.close();
	}
})();
