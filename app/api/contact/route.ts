import { Resend } from "resend";
import { email } from "../../../data/profile";
const attempts = new Map<string, number[]>();
export async function POST(request: Request) {
	const fail = (status: number) => new Response(null, { status });
	if (
		!request.headers.get("content-type")?.startsWith("application/json") ||
		Number(request.headers.get("content-length")) > 24000
	)
		return fail(400);
	try {
		const {
			name,
			email: replyTo,
			subject,
			message,
			website,
		} = await request.json();
		if (
			website ||
			[name, replyTo, subject, message].some(
				(x, i) =>
					typeof x !== "string" ||
					!x.trim() ||
					x.length > [100, 254, 160, 4000][i] ||
					(i < 3 && /[\r\n]/.test(x)),
			) ||
			!/^\S+@[^@\s]+\.[^@\s]+$/.test(replyTo)
		)
			return fail(400);
		const { RESEND_API_KEY, CONTACT_FROM } = process.env;
		if (!RESEND_API_KEY || !CONTACT_FROM) return fail(503);
		const key = request.headers.get("x-real-ip") || "local",
			now = Date.now();
		const recent = (attempts.get(key) || []).filter((t) => now - t < 60000);
		if (recent.length >= 3) return fail(429);
		if (attempts.size >= 5000) attempts.delete(attempts.keys().next().value!);
		attempts.set(key, [...recent, now]);
		const { error } = await new Resend(RESEND_API_KEY).emails.send({
			from: CONTACT_FROM,
			to: email,
			subject,
			replyTo,
			text: name + " <" + replyTo + ">\n\n" + message,
		});
		return fail(error ? 502 : 200);
	} catch {
		return fail(400);
	}
}
