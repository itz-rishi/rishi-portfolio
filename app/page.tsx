import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import {
	FaGithub,
	FaLinkedinIn,
	FaJava,
	FaHtml5,
	FaNodeJs,
	FaDatabase,
	FaGitAlt,
	FaCode,
} from "react-icons/fa";
import * as p from "../data/profile";
import Header from "../components/Header";
import Contact from "../sections/Contact";
import Repos from "../sections/Repos";
import dynamic from "next/dynamic";
const Terminal = dynamic(() => import("../components/Terminal"));
function Social() {
	return (
		<div className="flex items-center gap-6">
			<a aria-label="GitHub" href={p.github}>
				<FaGithub />
			</a>
			<a aria-label="LinkedIn" href={p.linkedin}>
				<FaLinkedinIn />
			</a>
		</div>
	);
}
export default function Page() {
	return (
		<>
			<Header />
			<main>
				<section id="home">
					<div className="backtype" aria-hidden="true">
						Portfolio
					</div>
					<div className="portrait">
						<Image
							src="/images/avatar/rishi.webp"
							alt="Rishi Mathur"
							fill
							priority
							sizes="(max-width:760px) 100vw, 62vw"
						/>
					</div>
					<div className="code" aria-hidden="true">
						&lt;/&gt;
						<br />
						<span>{"{ }"}</span>
					</div>
					<div className="title">
						<small>HELLO, I’M</small>
						<h1 aria-label={p.name}>
							{p.name.split(" ").map((word) => (
								<span key={word}>
									{[...word].map((c, i) => (
										<em key={i}>{c}</em>
									))}
								</span>
							))}
						</h1>
						<div className="role">
							{p.role.split(" & ")[0]}
							<br />
							&amp; {p.role.split(" & ")[1]}
						</div>
						<div className="stats">
							<a href="#work">
								<b>0{p.projects.length}</b>Selected projects
							</a>
							<a href="#experience">
								<b>150+</b>DSA problems
							</a>
							<a href="#experience">
								<b>’22</b>Freelance since
							</a>
						</div>
						<p>{p.intro}</p>
						<div className="actions">
							<a className="cta" href="#work">
								Explore my work <ArrowUpRight />
							</a>
							<a download href={p.resume}>
								Download resume <Download />
							</a>
						</div>
					</div>
					<div className="bottom">
						<Social />
						<a href="#work">
							Scroll to explore <ArrowDown />
						</a>
						<small>
							<MapPin />
							Kanpur, India
						</small>
					</div>
				</section>
				<section id="work">
					<small>01 / Selected projects</small>
					<div className="spread">
						<h2>
							Work that
							<br />
							<b>ships.</b>
						</h2>
						<p>
							From employee records to voice commands, these four projects
							explore different ways to make everyday tasks easier.
						</p>
					</div>
					{p.projects.map((x, i) => (
						<article key={x.title}>
							<div className="index">
								0{i + 1}
								<small>{x.category}</small>
							</div>
							<h3>{x.title}</h3>
							<p>{x.summary}</p>
							<div className="tags">
								{x.stack.split(" · ").map((t) => (
									<span key={t}>{t}</span>
								))}
							</div>
							<details>
								<summary>Project details</summary>
								<p>{x.detail}</p>
								{x.image && (
									<Image src={x.image} width={600} height={360} alt={x.title} />
								)}
								{x.repo && <a href={x.repo}>Source ↗</a>}
								{x.demo && <a href={x.demo}>Demo ↗</a>}
							</details>
						</article>
					))}
					<Repos />
				</section>
				<section id="experience">
					<small>02 / Milestones</small>
					<div className="spread">
						<h2>
							Built fast.
							<br />
							<b>Shipped real.</b>
						</h2>
						<div>
							{p.achievements.map(([num, suffix, label]) => (
								<div className="metric" key={num}>
									<b>
										<span>{num}</span>
										{suffix}
									</b>
									<p>{label}</p>
								</div>
							))}
						</div>
					</div>
				</section>
				<section id="about">
					<small>03 / About &amp; experience</small>
					<h2>
						Not just code.
						<br />
						<b>Code that ships.</b>
					</h2>
					<div className="bio">
						<div>
							<p>{p.about}</p>
							{p.education.map(([year, title, sub, city]) => (
								<div className="entry" key={year}>
									<small>{year}</small>
									<strong>{title}</strong>
									<p>
										{sub} · {city}
									</p>
								</div>
							))}
						</div>
						<div className="entry">
							<small>{p.experience[0]}</small>
							<strong>{p.experience[1]}</strong>
							<p>{p.experience[2]}</p>
							<p>{p.experience[3]}</p>
							<p>I also contribute to open source on GitHub.</p>
						</div>
						<blockquote>
							I don’t just write code. I build systems that solve real problems.
						</blockquote>
					</div>
					<div className="split">
						<div>
							<h3>Technical expertise</h3>
							{Object.entries(p.skills).map(([key, list], i) => {
								const Icon = [
									FaJava,
									FaHtml5,
									FaNodeJs,
									FaDatabase,
									FaGitAlt,
									FaCode,
								][i];
								return (
									<details key={key} open={i === 0}>
										<summary>
											<Icon />
											{key}
										</summary>
										<p>{list}</p>
									</details>
								);
							})}
						</div>
						<div>
							<h3>Certifications</h3>
							{p.certificates.map((x) =>
								x.url ? (
									<a className="row" href={x.url} key={x.title}>
										{x.title}
										<ArrowUpRight />
									</a>
								) : (
									<p key={x.title}>{x.title}</p>
								),
							)}
						</div>
					</div>
					<h3 id="terminal">Developer terminal</h3>
					<Terminal />
				</section>
				<section id="contact">
					<small>04 / Contact</small>
					<h2>
						Let’s work
						<br />
						<b>together.</b>
					</h2>
					<div className="split">
						<div>
							<Contact
								enabled={
									!!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)
								}
							/>
						</div>
						<div>
							<h3>
								Ship it.
								<br />
								<b>For real.</b>
							</h3>
							<Social />
							<br />
							<a download href={p.resume}>
								Download resume ↓
							</a>
							<p>{p.location}</p>
						</div>
					</div>
					<a className="top" href="#home">
						Back to top ↑
					</a>
				</section>
			</main>
		</>
	);
}
