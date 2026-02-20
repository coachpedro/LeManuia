import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { homeownershipSteps } from "@/data/programs";
import { programStats } from "@/data/stats";
import { testimonials } from "@/data/testimonials";
import { upcomingEvents } from "@/data/events";
import {
  ArrowRight,
  Quote,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  Home,
  TrendingUp,
  CreditCard,
  BookOpen,
  DollarSign,
  Key,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Homeownership & Credit Building",
  description:
    "Le Manuia's homeownership programs help minority families build credit, access down payment assistance, and achieve the dream of homeownership.",
};

const stepIcons = [CreditCard, TrendingUp, BookOpen, DollarSign, Key];

export default function HomeownershipPage() {
  const homeTestimonials = testimonials.filter((t) => t.program === "Homeownership & Credit");
  const homeEvents = upcomingEvents.filter((e) => e.program === "Homeownership & Credit");

  return (
    <>
      <Hero
        title="Homeownership & Credit Building"
        subtitle="Building Generational Wealth"
        description="From credit building to closing day — we guide minority families on the path to homeownership and lasting financial stability."
      />

      {/* Overview */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-neutral-500">
              Homeownership is one of the most powerful tools for building generational wealth,
              yet systemic barriers have historically kept many minority families from achieving
              this goal. Our comprehensive program addresses every step of the journey — from
              understanding credit to getting the keys to your first home.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {programStats.homeownership.map((stat) => (
              <Card key={stat.label} className="text-center">
                <p className="font-heading text-3xl font-semibold text-accent">
                  {stat.value.toLocaleString()}{stat.suffix}
                </p>
                <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Your Journey"
            title="The Path to Homeownership"
            description="Our proven five-step process guides you from where you are today to the home of your dreams."
          />
          <div className="mx-auto max-w-4xl">
            <div className="space-y-6">
              {homeownershipSteps.map((step, i) => {
                const Icon = stepIcons[i];
                return (
                  <div key={step.step} className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      {i < homeownershipSteps.length - 1 && (
                        <div className="mt-2 h-full w-0.5 bg-neutral-200" />
                      )}
                    </div>
                    <Card className="mb-0 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="accent">Step {step.step}</Badge>
                        <h3 className="font-heading text-lg font-semibold text-neutral-900">{step.title}</h3>
                      </div>
                      <p className="mt-2 text-neutral-500">{step.description}</p>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Program Details"
            title="What We Offer"
          />
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <h3 className="font-heading text-xl font-semibold text-neutral-900">Credit Building Program</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Free credit report review and analysis",
                  "Personalized credit improvement action plan",
                  "Dispute assistance for errors on your report",
                  "Monthly check-ins to track progress",
                  "Financial literacy education",
                  "Budgeting and debt reduction strategies",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-500">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <h3 className="font-heading text-xl font-semibold text-neutral-900">Homebuyer Education</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "HUD-certified homebuyer education workshops",
                  "One-on-one financial coaching sessions",
                  "Mortgage pre-qualification guidance",
                  "Down payment assistance program navigation",
                  "Home inspection and closing process walkthrough",
                  "Post-purchase sustainability support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-500">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Upcoming Workshops */}
      {homeEvents.length > 0 && (
        <section className="bg-sand py-24">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              label="Workshops"
              title="Upcoming Sessions"
            />
            <div className="grid gap-6 md:grid-cols-2">
              {homeEvents.map((event) => (
                <Card key={event.id} hover>
                  <Badge variant="accent">{event.type}</Badge>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-neutral-900">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-500">{event.description}</p>
                  <div className="mt-4 space-y-2 text-sm text-neutral-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {new Date(event.date + "T00:00:00").toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Success Stories */}
      {homeTestimonials.length > 0 && (
        <section className="relative overflow-hidden bg-accent py-24">
          {/* Floating blob shapes for atmosphere */}
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-6">
            <SectionHeading
              title="Success Stories"
              dark
            />
            <div className="grid gap-8 md:grid-cols-2">
              {homeTestimonials.map((t) => (
                <Card key={t.id} variant="glass" className="p-8">
                  <Quote className="mb-4 h-8 w-8 text-white/30" />
                  <blockquote className="text-lg leading-relaxed text-white/90">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6">
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-white/60">{t.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Home className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-6 font-heading text-3xl font-semibold text-neutral-900">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-4 text-lg text-neutral-500">
              Whether you&apos;re just beginning to build credit or ready to start house hunting,
              we&apos;re here to guide you every step of the way. All services are free.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact">
                <Button size="lg">
                  Start Your Journey
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/events">
                <Button variant="outline" size="lg">
                  <Calendar className="h-4 w-4" />
                  View Workshop Schedule
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
