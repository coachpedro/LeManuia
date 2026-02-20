"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CallToAction } from "@/components/sections/CallToAction";
import { testimonials } from "@/data/testimonials";
import { programStats } from "@/data/stats";
import { Quote, TrendingUp, Users, Home, Shield, BarChart3, FileText } from "lucide-react";
import Link from "next/link";

const programFilters = ["All", "Youth Empowerment", "Homeownership & Credit", "Housing Stability"];

const yearlyGrowth = [
  { year: "2020", youth: 120, homeowners: 20, housed: 100 },
  { year: "2021", youth: 200, homeowners: 45, housed: 150 },
  { year: "2022", youth: 320, homeowners: 75, housed: 220 },
  { year: "2023", youth: 400, homeowners: 100, housed: 280 },
  { year: "2024", youth: 500, homeowners: 120, housed: 350 },
];

export default function ImpactPage() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? testimonials
      : testimonials.filter((t) => t.program === filter);

  return (
    <>
      <Hero
        title="Our Impact"
        subtitle="Real Results"
        description="Every number represents a life changed. See the measurable difference our programs make in the community."
      />

      <ImpactStats />

      {/* Program-specific Stats */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="By The Numbers"
            title="Impact Across Our Programs"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {/* Youth */}
            <Card className="border-t-4 border-t-secondary">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-5 w-5 text-secondary" />
                <h3 className="font-heading font-semibold text-neutral-900">Youth Empowerment</h3>
              </div>
              <div className="space-y-3">
                {programStats.youth.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">{stat.label}</span>
                    <span className="font-semibold text-neutral-900">
                      {stat.value.toLocaleString()}{stat.suffix}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Homeownership */}
            <Card className="border-t-4 border-t-accent">
              <div className="flex items-center gap-2 mb-4">
                <Home className="h-5 w-5 text-accent" />
                <h3 className="font-heading font-semibold text-neutral-900">Homeownership & Credit</h3>
              </div>
              <div className="space-y-3">
                {programStats.homeownership.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">{stat.label}</span>
                    <span className="font-semibold text-neutral-900">
                      {stat.value.toLocaleString()}{stat.suffix}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Housing */}
            <Card className="border-t-4 border-t-primary">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-primary" />
                <h3 className="font-heading font-semibold text-neutral-900">Housing Stability</h3>
              </div>
              <div className="space-y-3">
                {programStats.housing.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">{stat.label}</span>
                    <span className="font-semibold text-neutral-900">
                      {stat.value.toLocaleString()}{stat.suffix}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Growth Chart */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Growth"
            title="Year-Over-Year Impact"
            description="Our reach and impact have grown steadily since we started."
          />
          <div className="mx-auto max-w-4xl">
            <Card>
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h3 className="font-heading font-semibold text-neutral-900">People Served by Year</h3>
              </div>
              <div className="space-y-4">
                {yearlyGrowth.map((year) => {
                  const total = year.youth + year.homeowners + year.housed;
                  const maxTotal = 970; // max row for scale
                  return (
                    <div key={year.year} className="flex items-center gap-4">
                      <span className="w-12 text-sm font-semibold text-neutral-900">{year.year}</span>
                      <div className="flex-1">
                        <div className="flex h-8 overflow-hidden rounded-lg bg-neutral-100">
                          <div
                            className="bg-secondary transition-all"
                            style={{ width: `${(year.youth / maxTotal) * 100}%` }}
                            title={`Youth: ${year.youth}`}
                          />
                          <div
                            className="bg-accent transition-all"
                            style={{ width: `${(year.homeowners / maxTotal) * 100}%` }}
                            title={`Homeowners: ${year.homeowners}`}
                          />
                          <div
                            className="bg-primary transition-all"
                            style={{ width: `${(year.housed / maxTotal) * 100}%` }}
                            title={`Housed: ${year.housed}`}
                          />
                        </div>
                      </div>
                      <span className="w-12 text-right text-sm font-semibold text-neutral-700">{total}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-secondary" /> Youth Served
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-accent" /> Homeowners Created
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-primary" /> People Housed
                </span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Stories"
            title="Voices from Our Community"
          />
          <div className="mb-8 flex flex-wrap gap-2 justify-center">
            {programFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  filter === f
                    ? "bg-primary text-white"
                    : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <Card key={t.id}>
                <Quote className="h-8 w-8 text-primary/20" />
                <blockquote className="mt-3 text-neutral-700 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
                  <div>
                    <p className="font-heading font-semibold text-neutral-900">{t.name}</p>
                    <p className="text-xs text-neutral-500">{t.role}</p>
                  </div>
                  <Badge variant="primary">{t.program}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Report */}
      <section className="relative overflow-hidden bg-primary py-24 gradient-mesh-ocean grain">
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FileText className="mx-auto h-12 w-12 text-white/60" />
          <h2 className="mt-6 font-heading text-3xl font-semibold text-white">
            Annual Report
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Our annual report provides a comprehensive look at our programs, financials,
            and impact. Download the latest report to see how your support makes a difference.
          </p>
          <Link
            href="#"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
          >
            <FileText className="h-4 w-4" />
            Download 2025 Annual Report
          </Link>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
