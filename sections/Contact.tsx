"use client";
import { useState } from "react";
import { email } from "../data/profile";
export default function Contact({ enabled }: { enabled: boolean }) {
	const [status, set] = useState(""),
		[copy, label] = useState("Copy email");
	return (
		<>
			<div className="flex flex-wrap gap-5 items-center">
				<a href={"mailto:" + email}>{email}</a>
				<button
					type="button"
					onClick={async () => {
						try {
							await navigator.clipboard.writeText(email);
							label("Copied");
						} catch {
							label("Select email to copy");
						}
					}}
				>
					{copy}
				</button>
			</div>
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					const form = e.currentTarget,
						data = Object.fromEntries(new FormData(form));
					if (!enabled) {
						window.location.href =
							"mailto:" +
							email +
							"?subject=" +
							encodeURIComponent(String(data.subject)) +
							"&body=" +
							encodeURIComponent(
								data.message + "\n" + data.name + " · " + data.email,
							);
						return;
					}
					set("Sending…");
					try {
						const res = await fetch("/api/contact", {
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify(data),
						});
						if (res.ok) {
							form.reset();
							set("Message sent.");
						} else
							set(
								res.status === 429
									? "Please wait a minute before trying again."
									: "Delivery failed. Please email me directly.",
							);
					} catch {
						set("Connection failed. Please email me directly.");
					}
				}}
			>
				{["Name", "Email", "Subject", "Message"].map((x, i) => (
					<label htmlFor={x} key={x}>
						{x}
						{i === 3 ? (
							<textarea id={x} required name="message" maxLength={4000} />
						) : (
							<input
								id={x}
								required
								name={x.toLowerCase()}
								type={i === 1 ? "email" : "text"}
								maxLength={[100, 254, 160][i]}
							/>
						)}
					</label>
				))}
				<input hidden name="website" tabIndex={-1} autoComplete="off" />
				{!enabled && (
					<p>
						Direct delivery isn’t configured. Send this draft through your email
						app.
					</p>
				)}
				<button type="submit" className="cta" disabled={status === "Sending…"}>
					{enabled ? "Send message ↗" : "Open email draft ↗"}
				</button>
				<p role="status">{status}</p>
			</form>
		</>
	);
}
