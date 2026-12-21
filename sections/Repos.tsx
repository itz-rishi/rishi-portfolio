"use client";
import { useEffect, useState } from "react";
import { github } from "../data/profile";
type Repo = {
	name: string;
	html_url: string;
	description: string;
	language: string;
	stargazers_count: number;
	forks_count: number;
	fork: boolean;
};
export default function Repos() {
	const [rows, set] = useState<Repo[]>([]);
	useEffect(() => {
		async function load() {
			try {
				const cache = JSON.parse(localStorage.getItem("rm-repos") || "null");
				if (cache) {
					set(cache.rows);
					if (Date.now() - cache.time < 3600000) return;
				}
			} catch {}
			try {
				const res = await fetch(
					"https://api.github.com/users/" +
						github.split("/").pop() +
						"/repos?sort=updated&per_page=30",
				);
				if (!res.ok) return;
				const rows = ((await res.json()) as Repo[])
					.filter((x) => !x.fork)
					.slice(0, 3);
				set(rows);
				localStorage.setItem(
					"rm-repos",
					JSON.stringify({ rows, time: Date.now() }),
				);
			} catch {}
		}
		load();
	}, []);
	return (
		<aside>
			<h3>
				<a href={github}>GitHub repositories ↗</a>
			</h3>
			{rows.map((r) => (
				<a
					className="row"
					key={r.name}
					href={github + "/" + encodeURIComponent(r.name)}
				>
					<strong>{r.name}</strong>
					<p>{r.description}</p>
					<small>
						{r.language} ☆ {r.stargazers_count} · {r.forks_count} forks
					</small>
				</a>
			))}
		</aside>
	);
}
