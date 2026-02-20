import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { CallToAction } from "@/components/sections/CallToAction";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Target, Eye, Heart, Star, Users, Handshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Le Manuia's mission, story, and the team dedicated to empowering communities through youth development, homeownership, and housing stability.",
};

const values = [
  {
    icon: Heart,
    title: "Community First",
    description: "Every decision we make is rooted in the needs and voices of the communities we serve.",
  },
  {
    icon: Star,
    title: "Empowerment",
    description: "We don't just provide services — we equip people with the tools and knowledge to thrive independently.",
  },
  {
    icon: Users,
    title: "Equity & Inclusion",
    description: "We are committed to breaking down barriers and creating opportunity for all, especially those historically underserved.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    description: "We believe in the power of collaboration — working alongside families, organizations, and institutions to multiply our impact.",
  },
];

const milestones = [
  { year: "2018", title: "Founded", description: "Le Manuia was established with a mission to uplift underserved communities." },
  { year: "2019", title: "First Youth Program", description: "Launched our first basketball league serving 50 youth in the community." },
  { year: "2020", title: "Housing Support", description: "Expanded to housing stability services, helping 100+ families during the pandemic." },
  { year: "2021", title: "Homeownership Program", description: "Introduced credit building workshops and homebuyer education classes." },
  { year: "2022", title: "Growing Impact", description: "Reached 200+ families with homeownership counseling and down payment assistance." },
  { year: "2023", title: "Community Center", description: "Opened our community center as a hub for all programs and services." },
  { year: "2024", title: "500+ Youth Served", description: "Youth empowerment programs grew to serve over 500 young people annually." },
  { year: "2025", title: "Expanding Reach", description: "Launched new partnerships and expanded resource navigation services." },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Le Manuia"
        subtitle="Our Story"
        description="Building pathways to opportunity and stability for every family in our community."
      />

      {/* Story Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              label="Our Story"
              title="Why Le Manuia Exists"
              align="left"
            />
            <div className="space-y-6 text-lg leading-relaxed text-neutral-600">
              <p>
                <strong className="text-neutral-900">Le Manuia</strong> — meaning
                &ldquo;the good life&rdquo; — was born from a simple belief: that every family
                deserves access to the resources, support, and opportunities needed to thrive.
              </p>
              <p>
                Founded by community members who experienced firsthand the challenges of
                navigating housing instability, limited educational resources, and systemic
                barriers to homeownership, Le Manuia was created to bridge the gap between
                need and opportunity.
              </p>
              <p>
                What started as a youth basketball league in a local park has grown into a
                comprehensive community development organization serving hundreds of families
                each year. Our programs address the interconnected challenges that communities
                of color face — from youth development to financial literacy to housing security.
              </p>
              <p>
                We believe that when you invest in a young person&apos;s potential, strengthen a
                family&apos;s financial foundation, and ensure stable housing, you create a
                ripple effect that transforms entire communities for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="gradient-mesh-warm py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <Card variant="featured">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-neutral-900">Our Mission</h3>
              </div>
              <p className="text-neutral-600 leading-relaxed">
                To empower underserved communities through youth development, minority
                homeownership support, and housing stability services — creating lasting
                pathways to opportunity, equity, and self-sufficiency.
              </p>
            </Card>
            <Card className="border-l-4 border-l-accent">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <Eye className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-neutral-900">Our Vision</h3>
              </div>
              <p className="text-neutral-600 leading-relaxed">
                A future where every young person has the opportunity to excel, every family
                can build generational wealth through homeownership, and every individual
                has access to safe, stable housing.
              </p>
            </Card>
          </div>

          <div className="mt-20">
            <SectionHeading title="Our Values" />
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-sm border border-neutral-100">
                    <value.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <h4 className="font-heading text-lg font-semibold text-neutral-900">{value.title}</h4>
                  <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TeamGrid />

      {/* Timeline */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Our Journey"
            title="Milestones Along the Way"
          />
          <div className="mx-auto max-w-3xl">
            <div className="relative space-y-8 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200 sm:before:left-1/2 sm:before:-translate-x-px">
              {milestones.map((milestone, i) => (
                <div
                  key={milestone.year}
                  className={`relative flex gap-6 sm:gap-0 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                    <span className="text-sm font-bold text-secondary">{milestone.year}</span>
                    <h4 className="font-heading font-semibold text-neutral-900">{milestone.title}</h4>
                    <p className="mt-1 text-sm text-neutral-500">{milestone.description}</p>
                  </div>
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    {milestone.year.slice(2)}
                  </div>
                  <div className="hidden flex-1 sm:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
