import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter/index.css";
import "lenis/dist/lenis.css";
import "./style.css";
import { Analytics } from "@vercel/analytics/next";
import { name, role, intro, github, linkedin } from "../data/profile";
import { url } from "../lib/site";
export const metadata = {
	metadataBase: new URL(url),
	title: name + " | " + role,
	description: intro,
	openGraph: {
		title: name + " | " + role,
		description: intro,
		images: ["/share.jpg"],
		url,
	},
};
export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "Person",
							name,
							jobTitle: role,
							url,
							sameAs: [github, linkedin],
							image: url + "/images/avatar/rishi.webp",
						}),
					}}
				/>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
import "./reel.css";

import "./motion.css";
