"use client";
import { useState, useRef } from "react";
import * as p from "../data/profile";
const commands: Record<string, React.ReactNode> = {
	help: "",
	whoami: p.name + " · " + p.role,
	about: p.about,
	skills: Object.values(p.skills).join("\n"),
	projects: p.projects.map((x) => x.title).join("\n"),
	experience: p.experience.join("\n"),
	education: p.education.map((x) => x.slice(0, 4).join(" · ")).join("\n"),
	certifications: p.certificates.map((x) => x.title).join("\n"),
	github: <a href={p.github}>{p.github}</a>,
	linkedin: <a href={p.linkedin}>LinkedIn ↗</a>,
	contact: <a href={"mailto:" + p.email}>{p.email}</a>,
	resume: (
		<a download href={p.resume}>
			Download PDF ↓
		</a>
	),
	clear: "",
};
const keys = Object.keys(commands);
commands.help = keys.join("  ");
export default function Terminal() {
	const [value, set] = useState(""),
		[lines, log] = useState<string[]>(["help"]);
	const history = useRef<string[]>([]),
		index = useRef(0);
	return (
		<div className="shell" data-lenis-prevent>
			<div aria-live="polite">
				{lines.map((x, i) => (
					<div key={i}>
						<b>rm ~ $ {x}</b>
						<div>
							{keys.includes(x) ? commands[x] : "Unknown command. Try help."}
						</div>
					</div>
				))}
			</div>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					const x = value.trim().toLowerCase();
					if (!x) return;
					index.current = history.current.push(x);
					log(x === "clear" ? [] : [...lines.slice(-24), x]);
					set("");
					const box = e.currentTarget.parentElement!;
					requestAnimationFrame(() => (box.scrollTop = box.scrollHeight));
				}}
			>
				<label>
					rm ~ ${" "}
					<input
						aria-label="Terminal command"
						autoCapitalize="none"
						autoComplete="off"
						value={value}
						onChange={(e) => set(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Tab" && value && !e.shiftKey) {
								const match = keys.find(
									(x) => x.startsWith(value) && x !== value,
								);
								if (match) {
									e.preventDefault();
									set(match);
								}
							}
							if (["ArrowUp", "ArrowDown"].includes(e.key)) {
								e.preventDefault();
								index.current = Math.min(
									history.current.length,
									Math.max(0, index.current + (e.key === "ArrowUp" ? -1 : 1)),
								);
								set(history.current[index.current] || "");
							}
						}}
					/>
				</label>
				<button type="submit">Run ↵</button>
			</form>
		</div>
	);
}
