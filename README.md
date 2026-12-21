# Rishi Mathur · Portfolio

**Live portfolio** · [rishi-portfolio-xrbi.vercel.app](https://rishi-portfolio-xrbi.vercel.app/)

I’m Rishi Mathur, a full stack developer and automation engineer based in Kanpur, India. I build web applications and Discord bots, and I’m studying Computer Science and Engineering with a specialization in the Internet of Things at PSIT.

## Explore the portfolio

- [Selected work](https://rishi-portfolio-xrbi.vercel.app/#work) walks through four projects. Each entry includes a workflow, a technology stack and an expandable engineering question.
- [Freelance experience](https://rishi-portfolio-xrbi.vercel.app/#experience) covers my Discord development and community management work since 2022.
- [Background](https://rishi-portfolio-xrbi.vercel.app/#about) includes my education, technical skills and five linked certificates.
- [Developer terminal](https://rishi-portfolio-xrbi.vercel.app/#terminal) lets you explore from the keyboard. Try `help`, `projects` or `skills`. Use Tab to complete commands and the arrow keys to revisit them.
- [Contact](https://rishi-portfolio-xrbi.vercel.app/#contact) includes email, social links and a downloadable résumé.

## Project guide

| Project | Engineering focus | Main tools |
| --- | --- | --- |
| Employee Management System | Role-based access, attendance, leave and payslips | Node.js, Express, MongoDB |
| JARVIS AI Voice Assistant | Voice commands and spoken conversational responses | Python, SpeechRecognition, pyttsx3, OpenAI API |
| Weather Application | Live conditions, responsive themes and network errors | JavaScript, HTML, CSS, REST API |
| Student Management System | Roll-number lookups and persistent records | C, structs, binary file I/O |

## How the site works

Next.js App Router and TypeScript handle pages and server routes. Tailwind and custom CSS define the responsive layouts. GSAP animates the opening blueprint and scroll reveals, while Lenis handles smooth navigation. The colored pointers represent skills and do not track visitors.

## Run locally

Use Node 22.22 or a compatible newer LTS with npm. In PowerShell on the original workstation the local runtime can be enabled for one session with `$env:Path="$PWD\node-v22.22.0-win-x64;$env:Path"`.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use npm.cmd on Windows if PowerShell blocks npm.ps1.

## Production

Copy .env.example to .env.local and set SITE_URL to the public HTTPS origin without a trailing slash. To enable server delivery set RESEND_API_KEY and CONTACT_FROM (a verified Resend sender). Rebuild when configuration changes. Otherwise the site offers a mailto draft. The endpoint validates input, rejects a honeypot and limits requests per IP per process. For distributed deployments use a shared limit or platform firewall and a trusted proxy setting x-real-ip.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

For Vercel, import the source repository as a Next.js project, choose the root directory, add the environment variables for the desired environments and deploy. Verify the production domain in sitemap.xml and send a test from the form after configuration. Keep local runtimes, .env.local, test artifacts and dependencies out of Git.

## Content and assets

- Edit data/profile.ts and data/links.json. Certificate URLs follow the original PDF annotation order. Check Drive sharing before launch. Local certificates can go in public/certificates.
- Replace public/images/avatar/rishi.webp and public/share.jpg together. Use a transparent 1085 × 1450 cutout. The current illustrated asset was created from the supplied photo. The public PDF in public/documents has the phone number removed. Review future versions for private text, links and metadata.
- Add approved screenshots to public/images/projects and set image to /images/projects/filename.webp. Add repo and demo only for verified destinations. No screenshots or verified individual project URLs were supplied. The editorial list hides missing images. Move approved entries from data/drafts.json into projects after confirming status, assets and descriptions.
- sections/Repos.tsx reads recent public GitHub repositories and caches results locally for an hour. The profile link works independently.
- app/style.css holds tokens and base responsive styles. app/reel.css and app/motion.css adjust the reel layout. hooks/useMotion.ts manages animation lifecycle. Test reduced motion and keyboard navigation after edits.
- The reel is a perspective recording of a laptop. Typography, dimensions, pointer paths and timing are approximations. The portfolio uses Rishi’s own content and verified counts.

## Checks

Run the production server on port 3202 and run `node tests/smoke.cjs` with Chrome installed. The script writes screenshots to the ignored .pdf directory. Inspect widths 320, 390, 768 and 1440. Pass a different local port as an argument if needed. The test sends only invalid form data to prevent accidental emails. It exercises Work navigation, project expansion, terminal commands, the résumé route and contact validation. Live mail, third-party sharing permissions and physical device testing require separate verification.

## Reel checkpoints

Run npm run build and npm start -- -p 3202, then node tests/frames.cjs 3202 to capture the two-pass blueprint reveal, hero, work, milestones, background and contact at 1440 and 390 pixels. Frames are written to .pdf locally. The GSAP sequence in hooks/useMotion.ts measures the HTML layers, draws selection frames, then releases the skill pointers. Hash links and restored scroll positions skip the opening. Reduced motion and low-core devices get static content. Scroll speed after the opening is user-controlled.
