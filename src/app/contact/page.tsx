"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CONTACT, SOCIAL_LINKS } from "@/lib/constants";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Send,
  CheckCircle,
} from "lucide-react";

const subjects = [
  "General Inquiry",
  "Youth Programs",
  "Homeownership & Credit",
  "Housing Stability",
  "Volunteer Opportunities",
  "Donations & Sponsorships",
  "Media & Press",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get in Touch"
        description="We'd love to hear from you. Reach out with questions, ideas, or to learn how you can get involved."
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <Card className="text-center py-16">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                    <CheckCircle className="h-8 w-8 text-accent" />
                  </div>
                  <h2 className="mt-6 font-heading text-2xl font-semibold text-neutral-900">
                    Message Sent!
                  </h2>
                  <p className="mt-3 text-neutral-500">
                    Thank you for reaching out. We&apos;ll get back to you within 1-2 business days.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Input label="Full Name" name="name" placeholder="Your name" required />
                    <Input label="Email" name="email" type="email" placeholder="you@example.com" required />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Input label="Phone (Optional)" name="phone" type="tel" placeholder="(555) 123-4567" />
                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-sm font-medium text-neutral-700">
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        className="block w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                      >
                        <option value="">Select a topic</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <Textarea
                    label="Message"
                    name="message"
                    placeholder="How can we help you?"
                    required
                  />
                  <Button type="submit" size="lg" disabled={loading}>
                    <Send className="h-4 w-4" />
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <Card>
                <h3 className="font-heading text-lg font-semibold text-neutral-900">Contact Information</h3>
                <div className="mt-5 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Email</p>
                      <a href={`mailto:${CONTACT.email}`} className="text-sm text-primary hover:text-primary-light transition-colors">
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Phone</p>
                      <a href={`tel:${CONTACT.phone}`} className="text-sm text-primary hover:text-primary-light transition-colors">
                        {CONTACT.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Address</p>
                      <p className="text-sm text-neutral-500">
                        {CONTACT.address}<br />{CONTACT.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Office Hours</p>
                      <p className="text-sm text-neutral-500">{CONTACT.hours}</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="font-heading text-lg font-semibold text-neutral-900">Follow Us</h3>
                <p className="mt-2 text-sm text-neutral-500">
                  Stay connected and see our community impact in action.
                </p>
                <div className="mt-4 flex gap-2.5">
                  {[
                    { icon: Facebook, href: SOCIAL_LINKS.facebook, label: "Facebook" },
                    { icon: Instagram, href: SOCIAL_LINKS.instagram, label: "Instagram" },
                    { icon: Twitter, href: SOCIAL_LINKS.twitter, label: "Twitter" },
                    { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 transition-all duration-200 hover:bg-primary hover:text-white"
                      aria-label={label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
