"use client";

import { useState } from "react";

// The form endpoint is configured by the site owner in .env.local as
// NEXT_PUBLIC_CONTACT_FORM_ENDPOINT. Until it is set, the form explains
// that messages cannot be sent yet — no email address is invented here.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ENDPOINT) {
      setError(
        "The contact form is not connected yet. Please try again later.",
      );
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    const formData = new FormData(event.currentTarget);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
    } catch {
      setError(
        "Sorry, your message could not be sent. Please try again later.",
      );
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
        <p className="font-semibold text-teal-800">Thank you — message sent.</p>
        <p className="mt-2 text-slate-700">
          We will get back to you as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-slate-800">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
          Your email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-semibold text-slate-800">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        >
          <option value="whitening">Teeth whitening question</option>
          <option value="brushing">Brushing &amp; daily care</option>
          <option value="tools">Smile tools feedback</option>
          <option value="correction">Content correction</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-slate-800">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>
      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-teal-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-teal-700 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="text-sm text-slate-500">
        Your details are used only to reply to your message. See the{" "}
        <a href="/privacy-policy/" className="text-teal-700 underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
