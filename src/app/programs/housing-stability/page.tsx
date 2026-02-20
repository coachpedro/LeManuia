import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { housingServices } from "@/data/programs";
import { programStats } from "@/data/stats";
import { testimonials } from "@/data/testimonials";
import {
  Shield,
  Home,
  Zap,
  Heart,
  Activity,
  Briefcase,
  Scale,
  Phone,
  ArrowRight,
  Quote,
  ClipboardList,
  Search,
  FileText,
  Handshake,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Housing Stability",
  description:
    "Le Manuia connects individuals and families to essential housing resources, emergency assistance, and ongoing support for stable housing.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield, Home, Zap, Heart, Activity, Briefcase, Scale,
};

const processSteps = [
  { icon: Phone, title: "Reach Out", description: "Contact us by phone, email, or walk-in. We're here for you." },
  { icon: ClipboardList, title: "Assessment", description: "We evaluate your situation and identify your most urgent needs." },
  { icon: FileText, title: "Action Plan", description: "Together, we create a personalized plan to address your housing and related needs." },
  { icon: Search, title: "Connect", description: "We connect you with the right resources, services, and partner organizations." },
  { icon: UserCheck, title: "Follow Up", description: "We stay in touch to ensure you're getting the support you need and adjust the plan as things change." },
];

export default function HousingStabilityPage() {
  const housingTestimonials = testimonials.filter((t) => t.program === "Housing Stability");

  return (
    <>
      <Hero
        title="Housing Stability"
        subtitle="Resource Navigation & Support"
        description="Connecting individuals and families to essential resources for achieving and maintaining safe, stable housing."
      />

      {/* Overview */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-neutral-500">
              Housing instability affects every aspect of life — health, education, employment,
              and family well-being. Our housing stability program provides comprehensive
              support, from emergency assistance to long-term resource navigation, ensuring
              no one has to face these challenges alone.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {programStats.housing.map((stat) => (
              <Card key={stat.label} className="text-center">
                <p className="font-heading text-3xl font-semibold text-primary">
                  {stat.value.toLocaleString()}{stat.suffix}
                </p>
                <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Services"
            title="How We Help"
            description="We connect you to a wide range of support services based on your unique needs."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {housingServices.map((service) => {
              const Icon = iconMap[service.icon] || Shield;
              return (
                <Card key={service.name} hover>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-neutral-900">{service.name}</h3>
                  <p className="mt-2 text-sm text-neutral-500">{service.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Our Process"
            title="What to Expect"
            description="From your first contact to ongoing support, here's how we work with you."
          />
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6">
              {processSteps.map((step, i) => (
                <div key={step.title} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                      <step.icon className="h-5 w-5" />
                    </div>
                    {i < processSteps.length - 1 && (
                      <div className="mt-2 h-full w-0.5 bg-neutral-200" />
                    )}
                  </div>
                  <div className="pb-6">
                    <h3 className="font-heading text-lg font-semibold text-neutral-900">{step.title}</h3>
                    <p className="mt-1 text-neutral-500">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Crisis Support */}
      <section className="bg-error/5 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-error/10">
              <Phone className="h-8 w-8 text-error" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-neutral-900">
              Need Immediate Help?
            </h2>
            <p className="mt-3 text-neutral-500">
              If you or someone you know is facing an immediate housing crisis — eviction,
              homelessness, or unsafe living conditions — contact us right away. We can
              connect you with emergency resources.
            </p>
            <div className="mt-6 space-y-2">
              <p className="text-lg font-semibold text-neutral-900">
                Call us: <a href="tel:5551234567" className="text-primary hover:text-primary-light">(555) 123-4567</a>
              </p>
              <p className="text-sm text-neutral-500">
                National Housing Hotline: <a href="tel:211" className="text-primary hover:text-primary-light">2-1-1</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {housingTestimonials.length > 0 && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl">
              {housingTestimonials.map((t) => (
                <div key={t.id} className="rounded-2xl bg-primary/5 p-8 sm:p-12">
                  <Quote className="mb-4 h-10 w-10 text-primary/20" />
                  <blockquote className="text-xl leading-relaxed text-neutral-700">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <div>
                      <p className="font-heading font-semibold text-neutral-900">{t.name}</p>
                      <p className="text-sm text-neutral-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary py-24">
        {/* Floating blob shapes for atmosphere */}
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            You Don&apos;t Have to Navigate This Alone
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Whether you need help today or want to refer someone, we&apos;re here.
            All of our services are free and confidential.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/contact">
              <Button variant="secondary" size="lg">
                Get Help Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/resources">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Browse Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
