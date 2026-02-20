"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden bg-sand py-24">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 -right-20 h-[300px] w-[300px] rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[250px] w-[250px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-secondary/40" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Newsletter</span>
            <span className="h-px w-8 bg-secondary/40" />
          </div>
          <h2 className="font-heading text-3xl font-semibold text-neutral-900 sm:text-4xl">
            Stay Connected
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            Get updates on our programs, upcoming events, and community impact stories
            delivered to your inbox.
          </p>
          {submitted ? (
            <div className="mt-10 inline-flex items-center gap-3 rounded-xl bg-accent/10 border border-accent/20 px-8 py-5 text-accent">
              <CheckCircle className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">Thank you for subscribing!</p>
                <p className="mt-0.5 text-sm opacity-80">You&apos;ll hear from us soon.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-lg border border-neutral-200 bg-white px-5 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-primary/20 transition-all duration-200 hover:bg-primary-light hover:shadow-md"
              >
                <Send className="h-4 w-4" />
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
