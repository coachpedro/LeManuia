"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { DonationForm } from "@/components/donation/DonationForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Heart,
  HandHeart,
  Building2,
  CheckCircle,
  Send,
  BookOpen,
  Users,
  Trophy,
  Megaphone,
  Gift,
  Repeat,
  PiggyBank,
} from "lucide-react";

const volunteerRoles = [
  { icon: Trophy, title: "Sports Coach", description: "Lead youth sports teams in basketball, soccer, volleyball, or track." },
  { icon: BookOpen, title: "Tutor / Mentor", description: "Help youth with homework, test prep, or be a one-on-one mentor." },
  { icon: Megaphone, title: "Event Coordinator", description: "Help plan and run community events, workshops, and fundraisers." },
  { icon: Users, title: "Community Outreach", description: "Connect families with resources and spread the word about our programs." },
];

const sponsorTiers = [
  { name: "Community Partner", amount: "$1,000 – $4,999", benefits: ["Logo on website", "Social media recognition", "Newsletter mention"] },
  { name: "Impact Sponsor", amount: "$5,000 – $14,999", benefits: ["All Community Partner benefits", "Event sponsorship recognition", "Quarterly impact report"] },
  { name: "Champion Sponsor", amount: "$15,000+", benefits: ["All Impact Sponsor benefits", "Named program sponsorship", "VIP event access", "Custom partnership opportunities"] },
];

export default function GetInvolvedPage() {
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);

  return (
    <>
      <Hero
        title="Get Involved"
        subtitle="Make a Difference"
        description="Whether you give, volunteer, or partner with us — your support transforms lives and strengthens communities."
      />

      {/* Donate Section */}
      <section className="py-24" id="donate">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                label="Donate"
                title="Support Our Mission"
                align="left"
              />
              <p className="text-neutral-500 leading-relaxed">
                Every donation directly supports youth programs, homeownership counseling,
                and housing stability services. Your generosity helps families build brighter futures.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Heart, text: "100% of donations support programs and services" },
                  { icon: Repeat, text: "Monthly giving creates sustained impact" },
                  { icon: PiggyBank, text: "All donations are tax-deductible (501(c)(3))" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                      <Icon className="h-5 w-5 text-secondary" />
                    </div>
                    <p className="text-sm text-neutral-700">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <Card className="p-8">
              <DonationForm />
            </Card>
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section className="bg-sand py-24" id="volunteer">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Volunteer"
            title="Share Your Time & Talents"
            description="We're always looking for passionate people to help make a difference."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {volunteerRoles.map((role) => (
              <Card key={role.title} hover>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <role.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-neutral-900">{role.title}</h3>
                <p className="mt-2 text-sm text-neutral-500">{role.description}</p>
              </Card>
            ))}
          </div>

          {/* Volunteer Form */}
          <div className="mx-auto mt-16 max-w-2xl">
            <Card className="p-8">
              <h3 className="font-heading text-xl font-semibold text-neutral-900 text-center">
                Volunteer Application
              </h3>
              {volunteerSubmitted ? (
                <div className="mt-6 text-center">
                  <CheckCircle className="mx-auto h-12 w-12 text-accent" />
                  <p className="mt-4 font-semibold text-neutral-900">Application Received!</p>
                  <p className="mt-2 text-sm text-neutral-500">
                    Thank you for your interest in volunteering. We&apos;ll be in touch soon.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setVolunteerSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Full Name" placeholder="Your name" required />
                    <Input label="Email" type="email" placeholder="you@example.com" required />
                  </div>
                  <Input label="Phone" type="tel" placeholder="(555) 123-4567" />
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-neutral-700">
                      Areas of Interest
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {volunteerRoles.map((role) => (
                        <label key={role.title} className="flex items-center gap-2 text-sm text-neutral-700">
                          <input type="checkbox" name="interests" value={role.title} className="rounded border-neutral-300" />
                          {role.title}
                        </label>
                      ))}
                    </div>
                  </div>
                  <Textarea label="Why do you want to volunteer?" placeholder="Tell us about yourself and your motivation..." />
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4" />
                    Submit Application
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* Corporate Partners */}
      <section className="py-24" id="partners">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Partner With Us"
            title="Corporate Sponsorship"
            description="Align your organization with community impact. Partner with Le Manuia to make a lasting difference."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {sponsorTiers.map((tier, i) => (
              <Card key={tier.name} hover variant={i === 2 ? "featured" : "default"}>
                {i === 2 && (
                  <Badge variant="secondary" className="mb-3">Most Popular</Badge>
                )}
                <h3 className="font-heading text-xl font-semibold text-neutral-900">{tier.name}</h3>
                <p className="mt-1 text-2xl font-semibold text-primary">{tier.amount}</p>
                <ul className="mt-6 space-y-3">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-neutral-500">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="mt-6 w-full" onClick={() => window.location.href = '/contact'}>
                  Become a Partner
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Other Ways */}
      <section className="relative overflow-hidden bg-primary py-24 gradient-mesh-ocean grain">
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-3xl font-semibold text-white">Other Ways to Give</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Beyond financial donations and volunteering, there are many ways to support our mission.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: Gift, title: "In-Kind Donations", description: "Donate sports equipment, school supplies, office materials, or other items our programs need." },
              { icon: Building2, title: "Employer Match", description: "Many employers match charitable donations. Check if your company has a matching gift program." },
              { icon: HandHeart, title: "Planned Giving", description: "Include Le Manuia in your estate plans to create a lasting legacy of community empowerment." },
            ].map(({ icon: Icon, title, description }) => (
              <Card key={title} variant="glass">
                <Icon className="mx-auto h-8 w-8 text-white/80" />
                <h3 className="mt-4 font-heading font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/70">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
