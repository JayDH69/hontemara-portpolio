"use client";

import { useState } from "react";
import SectionTitle from "../../components/SectionTitle";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", message: "Please complete every field." });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    setStatus({ type: "success", message: "Thanks! Your message is ready to send." });
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <SectionTitle
        eyebrow="Contact"
        title="Let’s start a conversation"
        description="Have a project, opportunity, or good question? I’d be glad to hear it."
      />

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Email</p>
          <a className="mt-3 block text-xl font-semibold underline underline-offset-4" href="mailto:hello@jhepyhontemara.design">
            jhepy.hontemara@hcdc.edu.ph
          </a>
          <p className="mt-10 text-sm leading-6 text-stone-600 dark:text-stone-300">
            Available for freelance projects and thoughtful collaborations.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid gap-5">
          <label className="grid gap-2 text-sm font-semibold">
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="rounded-lg border border-stone-300 bg-transparent px-4 py-3 font-normal outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-lime-600 focus:shadow-lg focus:shadow-lime-500/10 dark:border-stone-700"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="rounded-lg border border-stone-300 bg-transparent px-4 py-3 font-normal outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-lime-600 focus:shadow-lg focus:shadow-lime-500/10 dark:border-stone-700"
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={6}
              className="resize-y rounded-lg border border-stone-300 bg-transparent px-4 py-3 font-normal outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-lime-600 focus:shadow-lg focus:shadow-lime-500/10 dark:border-stone-700"
              placeholder="Tell me about your project..."
            />
          </label>
          <button
            type="submit"
            className="w-fit rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:rotate-1 hover:bg-lime-400 hover:text-stone-950 active:scale-95 dark:bg-lime-300 dark:text-stone-950"
          >
            Send message
          </button>
          {status.message ? (
            <p
              role="status"
              className={`text-sm font-medium ${
                status.type === "error" ? "text-red-600" : "text-lime-700 dark:text-lime-300"
              }`}
            >
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
    </main>
  );
}
