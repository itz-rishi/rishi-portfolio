import { useEffect, useState } from "react";
export default function useMotion() {
	const [active, set] = useState("home");
	useEffect(() => {
		const sections = document.querySelectorAll("section");
		function update() {
			let current = "home";
			for (const s of sections)
				if (s.getBoundingClientRect().top < innerHeight * 0.42) current = s.id;
			set(current);
		}
		update();
		addEventListener("scroll", update);
		let stopped = false,
			cleanup = () => {};
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		const overlay = document.querySelector<HTMLElement>(".blueprint")!;
		if (
			reduced.matches ||
			navigator.hardwareConcurrency <= 2 ||
			location.hash ||
			scrollY
		)
			overlay.hidden = true;
		if (!reduced.matches && navigator.hardwareConcurrency > 2) {
			Promise.all([
				import("gsap"),
				import("gsap/ScrollTrigger"),
				import("lenis"),
			]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
				if (stopped) return;
				gsap.registerPlugin(ScrollTrigger);
				const lenis = new Lenis({ autoRaf: true, anchors: true });
				lenis.on("scroll", ScrollTrigger.update);
				let obstacles: DOMRect[] = [];
				function measure() {
					obstacles = Array.from(
						document.querySelectorAll(
							"section:not(#home) :is(h2,h3,p,small,strong,.tags,.index,.metric,blockquote,summary,.row,.shell,form,a,button)",
						),
						(el) => {
							const r = el.getBoundingClientRect();
							return new DOMRect(r.left, r.top + scrollY, r.width, r.height);
						},
					).filter((r) => r.width > 0);
				}
				measure();
				const pointers = gsap.utils.toArray<HTMLElement>(".fleet span");
				const frames: HTMLElement[] = [];
				const moves: ((e: PointerEvent) => void)[] = [];
				const ctx = gsap.context(() => {
					const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
					const mobile = innerWidth <= 760;
					const spots = mobile
						? [
								[8, 32],
								[80, 22],
								[84, 41],
								[6, 18],
							]
						: [
								[35, 48],
								[73, 53],
								[36, 72],
								[80, 32],
								[68, 74],
								[39, 26],
								[78, 86],
								[3, 29],
								[28, 17],
								[74, 14],
								[9, 11],
								[90, 22],
								[45, 82],
								[59, 65],
								[20, 91],
								[85, 73],
							];
					const play = !overlay.hidden && !scrollY && !location.hash;
					const layers = [
						"header nav",
						".backtype",
						".portrait",
						".title small",
						"h1",
						".role",
						".title p",
						".actions",
						".stats",
						".bottom",
					];
					const times = [
						0.48, 0.7, 0.78, 0.89, 1, 1.94, 2.08, 2.22, 2.29, 2.36,
					];
					if (play) {
						intro
							.to(
								overlay,
								{ backgroundColor: "rgba(7,14,26,0.08)", duration: 0.52 },
								1.14,
							)
							.from(
								"header,.bottom",
								{ opacity: 0, duration: 0.35, stagger: 1.7 },
								0.76,
							)
							.from(
								".portrait",
								{ clipPath: "inset(0 100% 0 0)", y: 32, duration: 0.56 },
								1.13,
							)
							.from(".title small", { opacity: 0 }, 1.18)
							.from(
								"h1 em",
								{ yPercent: 110, duration: 0.42, stagger: 0.025 },
								1.23,
							)
							.from(
								".backtype",
								{ clipPath: "inset(0 100% 0 0)", duration: 0.48 },
								1.58,
							)
							.from(
								".role,.title p,.actions,.stats a",
								{
									clipPath: "inset(0 100% 0 0)",
									opacity: 0,
									duration: 0.42,
									stagger: 0.12,
								},
								2.25,
							)
							.to(overlay, { autoAlpha: 0, duration: 0.25 }, 3.03);
					}
					pointers.forEach((el, i) => {
						const spot = spots[i % spots.length];
						const layer = document.querySelector<HTMLElement>(layers[i]);
						const box = layer?.getBoundingClientRect();
						const start = times[i] ?? 0.35;
						const endX = (spot[0] * innerWidth) / 100,
							endY = (spot[1] * innerHeight) / 100;
						if (play) {
							intro.fromTo(
								el,
								{
									x: (innerWidth * ((i * 37 + 9) % 90)) / 100,
									y: (innerHeight * ((i * 19 + 11) % 86)) / 100,
									opacity: 0,
								},
								{ opacity: 1, duration: 0.24 },
								0.08 + i * 0.025,
							);
							if (box?.width && layer) {
								const frame = document.createElement("div");
								frame.className = "frame";
								frame.dataset.label = layers[i]
									.replace(/[.#]/g, "")
									.toUpperCase();
								overlay.append(frame);
								frames.push(frame);
								gsap.set(frame, {
									left: box.left,
									top: box.top,
									width: box.width,
									height: box.height,
								});
								intro
									.to(
										el,
										{ x: box.left, y: box.top, duration: 0.28 },
										start - 0.28,
									)
									.fromTo(
										frame,
										{ clipPath: "inset(0 100% 100% 0)" },
										{ clipPath: "inset(0 -8px -8px 0)", duration: 0.45 },
										start,
									)
									.to(
										el,
										{
											x: Math.min(innerWidth - 65, box.right),
											y: Math.min(innerHeight - 40, box.bottom),
											duration: 0.45,
										},
										start,
									)
									.to(frame, { opacity: 0, duration: 0.22 }, start + 0.63);
							}
							intro.to(
								el,
								{
									x: endX,
									y: endY,
									opacity: i < spots.length ? 1 : 0,
									duration: 0.52,
								},
								start + 0.51,
							);
						}
						const target = { x: endX, y: endY };
						let dx = 0,
							dy = 0;
						moves.push((e) => {
							const x = target.x - e.clientX,
								y = target.y - e.clientY;
							const factor = Math.max(0, 1 - Math.hypot(x, y) / 135);
							dx = x * factor;
							dy = y * factor;
						});
						const placeX = gsap.quickSetter(el, "x", "px"),
							placeY = gsap.quickSetter(el, "y", "px");
						const float = (time: number) => {
							if (play && intro.time() < start + 1.03) return;
							const w = innerWidth,
								h = innerHeight,
								small = w <= 760;
							const coords = small
								? [
										[7, 32],
										[80, 22],
										[82, 40],
										[6, 18],
									][i % 4]
								: spot;
							const blend = Math.min(1, scrollY / (h * 0.65));
							const x = (coords[0] * w) / 100,
								y = (coords[1] * h) / 100;
							const wave =
								time * (0.28 + i * 0.012) + i * 2.17 + scrollY * 0.0013;
							const lane = (((i * 7) % 16) + 0.5) / 16;
							const px = (0.06 + 0.84 * lane + 0.045 * Math.sin(wave)) * w;
							const py =
								(0.16 + (0.68 * ((i * 5) % 16)) / 16 + 0.069 * Math.cos(wave)) *
								h;
							target.x = x + (px - x) * blend;
							target.y = y + (py - y) * blend;
							const left =
								target.x +
								Math.sin(time * (0.49 + i * 0.039) + i) * w * 0.016 +
								dx;
							const top =
								target.y + Math.cos(time * (0.68 + i * 0.025) + i) * 13 + dy;
							const pageY = top + scrollY;
							const covered =
								blend > 0 &&
								obstacles.some(
									(r) =>
										r.top < pageY + 26 &&
										r.bottom > pageY - 18 &&
										r.left < left + 80 &&
										r.right > left - 18,
								);
							const alpha = covered ? "0.06" : blend > 0.85 ? "0.9" : "1";
							if (el.style.opacity !== alpha) el.style.opacity = alpha;
							placeX(left);
							placeY(top);
							dx *= 0.94;
							dy *= 0.94;
						};
						gsap.ticker.add(float);
						removers.push(() => gsap.ticker.remove(float));
					});
					gsap.to(".portrait", {
						yPercent: 12,
						scrollTrigger: {
							trigger: "#home",
							start: "top top",
							end: "bottom top",
							scrub: true,
						},
					});
					gsap.to(".backtype", {
						yPercent: -24,
						scrollTrigger: {
							trigger: "#home",
							start: "top top",
							end: "bottom top",
							scrub: true,
						},
					});
					gsap.utils
						.toArray<HTMLElement>(
							"section h2,article,.entry,blockquote,.row,.metric,.tags,#contact h3",
						)
						.forEach((el) => {
							const timeline = gsap.timeline({
								scrollTrigger: { trigger: el, start: "top 94%", once: true },
							});
							timeline
								.from(el, {
									clipPath: "inset(0 100% 0 0)",
									duration: 0.57,
									ease: "power2.inOut",
								})
								.fromTo(
									el,
									{ outline: "1px solid #78bcff", outlineOffset: "3px" },
									{
										outlineColor: "transparent",
										duration: 0.28,
										clearProps: "outline,outlineOffset,clipPath",
									},
									0.51,
								);
							const num = el.querySelector(".metric span");
							if (num)
								timeline.from(
									num,
									{ innerText: 0, snap: { innerText: 1 }, duration: 1.05 },
									0.16,
								);
						});
				});
				function move(e: PointerEvent) {
					if (e.pointerType !== "mouse") return;
					for (const fn of moves) fn(e);
					gsap.set(".cursor", { x: e.clientX, y: e.clientY, opacity: 1 });
					gsap.to(".portrait img", {
						x: (e.clientX / innerWidth - 0.5) * 18,
						y: (e.clientY / innerHeight - 0.5) * 12,
						overwrite: true,
					});
					document.querySelectorAll(".cta").forEach((el) => {
						const r = el.getBoundingClientRect(),
							x = e.clientX - r.left - r.width / 2,
							y = e.clientY - r.top - r.height / 2;
						const near = Math.abs(x) < r.width / 2 && Math.abs(y) < 35;
						gsap.to(el, {
							x: near ? x * 0.09 : 0,
							y: near ? y * 0.15 : 0,
							overwrite: true,
						});
					});
				}
				const observer = new ResizeObserver(() => {
					measure();
					ScrollTrigger.refresh();
				});
				observer.observe(document.body);
				addEventListener("pointermove", move);
				cleanup = () => {
					observer.disconnect();
					removeEventListener("pointermove", move);
					for (const remove of removers) remove();
					ctx.revert();
					lenis.destroy();
					for (const frame of frames) frame.remove();
				};
			});
		}
		const removers: (() => void)[] = [];
		return () => {
			stopped = true;
			removeEventListener("scroll", update);
			cleanup();
		};
	}, []);
	return active;
}
