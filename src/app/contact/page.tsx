"use client";

import Footer from "@/components/Footer";
import portfolioData from "@/lib/portfolio-data";
import { useState } from "react";

export default function Contact() {
  const email = portfolioData.social.find((link) => link.icon === "email")?.href.trim();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("https://n8n.clariana.co.uk/webhook/portfolio-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ fullName: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    "w-full rounded-lg border border-white/15 bg-surface-container-low px-4 py-3 text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50";

  return (
    <main className="min-w-0">
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
        <header>
          <h1 className="mb-4 font-headline text-3xl font-bold tracking-tight sm:text-4xl">Contact</h1>
          <p className="max-w-sm leading-relaxed text-stone-300">
            Tell me about the role you’re hiring for or the task you’d like to automate.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            {email && (
              <a
                className="break-words text-primary underline-offset-4 hover:underline"
                href={`mailto:${email}`}
              >
                {email}
              </a>
            )}
            <p className="text-muted-foreground">{portfolioData.personal.location}</p>
          </div>
        </header>

        {submitStatus === "success" ? (
          <div role="status" className="rounded-xl bg-surface-container-low p-6">
            <h2 className="text-xl font-semibold">Message sent</h2>
            <p className="mt-2 text-stone-300">Thanks, I’ll reply by email.</p>
            <button
              onClick={() => setSubmitStatus("idle")}
              className="mt-6 text-sm text-primary hover:underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="fullName">
                Name
              </label>
              <input
                className={field}
                id="fullName"
                name="fullName"
                autoComplete="name"
                required
                value={formData.fullName}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="email">
                Email
              </label>
              <input
                className={field}
                id="email"
                name="email"
                autoComplete="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="message">
                Message
              </label>
              <textarea
                className={field}
                id="message"
                name="message"
                rows={6}
                required
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            {submitStatus === "error" && (
              <p role="alert" className="text-sm text-error">
                Your message didn’t go through. Please try again or email me directly.
              </p>
            )}
            <button
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-on-primary hover:opacity-90 disabled:opacity-50"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
      <Footer currentPage="contact" />
    </main>
  );
}
