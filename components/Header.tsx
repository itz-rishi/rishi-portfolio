"use client";
import { useState } from "react";
import { Menu, X, ArrowDownToLine, SquareTerminal } from "lucide-react";
import { resume, labels } from "../data/profile";
import useMotion from "../hooks/useMotion";
export default function Header() {
	const [open, toggle] = useState(false);
	const active = useMotion();
	return (
		<>
			<div className="cursor" />
			<div className="blueprint" aria-hidden="true" />
			<div className="fleet" data-place={active} aria-hidden="true">
				{labels.map((x) => (
					<span key={x}>{x}</span>
				))}
			</div>
			<div className="dock">
				<a href="#home">RM</a>
				<a href="#work">04 WORKS</a>
				<a href="#terminal">_ TERMINAL</a>
				<a href="#contact">CONTACT ↗</a>
			</div>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: delegated dismissal for navigation links and Escape */}
			<header
				onKeyDown={(e) => {
					if (e.key === "Escape") toggle(false);
				}}
				onClick={(e) => {
					if ((e.target as Element).closest("a")) toggle(false);
				}}
			>
				<a className="logo" href="#home" aria-label="Rishi Mathur home">
					RM<b>.</b>
				</a>
				<nav className={open ? "show" : ""}>
					{["home", "work", "experience", "about", "contact"].map((x) => (
						<a
							key={x}
							aria-current={active === x ? "location" : undefined}
							href={"#" + x}
						>
							{x}
						</a>
					))}
				</nav>
				<div className="flex items-center gap-5">
					<a aria-label="Developer terminal" href="#terminal">
						<SquareTerminal />
					</a>
					<a className="download" download href={resume}>
						Resume <ArrowDownToLine />
					</a>
					<button
						type="button"
						className="menu"
						aria-expanded={open}
						aria-label="Menu"
						onClick={() => toggle(!open)}
					>
						{open ? <X /> : <Menu />}
					</button>
				</div>
			</header>
		</>
	);
}
