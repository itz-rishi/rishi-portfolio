import links from "./links.json";
export const name = "Rishi Mathur",
	role = "Full Stack Developer & Automation Engineer",
	location = "Kanpur, Uttar Pradesh, India",
	email = "work.rishi@gmail.com",
	resume = "/documents/Rishi-Mathur.pdf",
	github = "https://github.com/itz-rishi",
	linkedin = "https://www.linkedin.com/in/rishi-mathur-7222402a8/";
export const intro =
	"I build intelligent web applications, automation systems, and digital experiences that turn ideas into real-world solutions.";
export const about =
	"I am a Computer Science and Engineering undergraduate specializing in IoT at PSIT, Kanpur. My interests include software engineering, full-stack development, intelligent automation, API integrations, and problem-solving.";
export const labels = [
	"Python",
	"Node.js",
	"SQL",
	"JavaScript",
	"Git",
	"Java",
	"REST API",
	"CSS",
	"Express.js",
	"MongoDB",
	"MySQL",
	"GitHub",
	"IoT",
	"AI",
	"Automation",
	"HTML",
];
export const achievements = [
	["150", "+", "DSA problems solved across LeetCode and HackerRank"],
	["2022", "", "Freelance development journey started"],
	["2027", "", "Expected B.Tech graduation"],
];
export const skills = {
	Languages: "Java, Python, C, JavaScript, SQL",
	Frontend: "HTML5, CSS3, JavaScript, Responsive Web Development",
	Backend: "Node.js, Express.js, REST APIs, Webhooks",
	Databases: "MongoDB, MySQL",
	Tools: "Git, GitHub, VS Code, IntelliJ IDEA, Postman, Figma",
	Foundations:
		"Data Structures and Algorithms, Database Management Systems, Full Stack Development, Automation, Discord Bot Development, API Integration, UI/UX Design, Internet of Things",
};
export const experience = [
	"2022 — Present",
	"Freelance Discord Bot Developer & Community Manager",
	"Independent Contractor · Remote",
	"I develop and deploy custom Discord bots for moderation, role assignments and community engagement. I connect REST APIs and webhooks to deliver notifications, retrieve media and track server activity.",
];
export const freelanceWork = [
	[
		"Community management",
		"I work with Discord communities directly. I also build and deploy the bots that handle recurring moderation tasks and assign member roles.",
	],
	[
		"Notifications and media",
		"I connect external services to Discord through REST APIs and webhooks. The bots can post automated notifications and fetch media inside a server.",
	],
	[
		"Engagement and analytics",
		"I build features that help members participate and give community managers a way to track server activity.",
	],
];
export const kanpurMap = "https://maps.app.goo.gl/9uB1CQu8Dg77nW4W8";
export const education = [
	[
		"2023 — 2027",
		"Pranveer Singh Institute of Technology (PSIT)",
		"B.Tech in Computer Science and Engineering (Internet of Things)",
		"Kanpur, Uttar Pradesh",
		"https://www.google.com/maps/search/?api=1&query=Pranveer+Singh+Institute+of+Technology+PSIT+Kanpur+Uttar+Pradesh",
	],
	[
		"2019 — 2022",
		"Harmilap Mission School",
		"Intermediate and High School",
		"Kanpur, Uttar Pradesh",
		"https://www.google.com/maps/search/?api=1&query=Harmilap+Mission+School+Kanpur+Uttar+Pradesh",
	],
];
export const certificates = [
	"AWS Academy Graduate — Generative AI Foundations",
	"AWS Cloud Practitioner Essentials",
	"Certification Course in Python",
	"Tata Forage Simulation",
	"Python for Data Science",
].map((title, i) => ({ title, url: links[i] }));
export type Project = {
	title: string;
	category: string;
	summary: string;
	detail: string;
	flow: string[];
	question: string;
	answer: string;
	stack: string;
	repo?: string;
	repoLabel?: string;
	demo?: string;
	image?: string;
};
export const projects: Project[] = [
	{
		title: "Employee Management System",
		repo: github + "/FullStack-EMS",
		category: "Full stack",
		flow: ["Sign in", "Check role", "Open controls"],
		question: "Who can change employee records?",
		answer:
			"A session identifies the signed-in user. The server checks their role before allowing access to administrative routes, keeping those controls separate from everyday attendance and leave tasks.",
		summary:
			"One workspace for employee records, attendance and leave requests.",
		detail:
			"The platform generates payslips automatically. Session management and role-based access checks keep administrative controls separate from employee workflows.",
		stack: "Node.js · Express.js · MongoDB · JavaScript",
	},
	{
		title: "JARVIS AI Voice Assistant",
		category: "Voice automation",
		flow: ["Speech", "Recognize intent", "Act or reply"],
		question: "What happens when a request isn’t a command?",
		answer:
			"A search or playback request triggers a task. When the request calls for conversation instead, JARVIS uses the OpenAI API as a fallback and speaks the response aloud.",
		summary:
			"A hands-free assistant for web searches, media playback and voice-controlled tasks.",
		detail:
			"Speech recognition converts spoken requests to text. For conversational requests, JARVIS uses the OpenAI API and reads responses aloud with pyttsx3.",
		stack: "Python · SpeechRecognition · pyttsx3 · OpenAI API",
	},
	{
		title: "Weather Application",
		repo: github + "/Weatherline",
		category: "Frontend",
		flow: ["Validate input", "Fetch weather", "Adapt theme"],
		question: "What if the weather service is unreachable?",
		answer:
			"Input validation catches invalid requests before they leave the browser. Network error handling covers a different case, when a valid request fails to return live weather data.",
		summary:
			"A responsive live weather interface that changes its theme with the weather.",
		detail:
			"The app validates input before requesting live conditions from a third-party REST API and handles network failures when data cannot be retrieved.",
		stack: "JavaScript · HTML5 · CSS3 · REST API",
	},
	{
		title: "Student Management System",
		repo: github + "/StudentManagementSystem-2.0",
		repoLabel: "Java v2.0 on GitHub",
		category: "Command line",
		flow: ["Roll number", "Find record", "Save changes"],
		question: "How do edits survive a restart?",
		answer:
			"The program uses a roll number to find the matching student record. It writes the updated struct to a binary file so the next session can read the saved changes.",
		summary:
			"A command-line tool for creating, finding, updating and deleting student records.",
		detail:
			"C structs organize academic records. Indexed roll-number lookups locate entries for updates, and binary files preserve the records between sessions.",
		stack: "C · Structs · File I/O",
	},
];
