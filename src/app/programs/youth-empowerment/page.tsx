import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { sportsPrograms, educationPrograms } from "@/data/programs";
import { programStats } from "@/data/stats";
import { testimonials } from "@/data/testimonials";
import {
  Trophy,
  BookOpen,
  GraduationCap,
  Users,
  Calendar,
  ArrowRight,
  Quote,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Youth Empowerment",
  description:
    "Le Manuia's youth empowerment programs build confidence, discipline, and opportunity through sports, education, and mentorship.",
};

const sportIcons = [Trophy, Trophy, Trophy, Trophy];

export default function YouthEmpowermentPage() {
  const youthTestimonials = testimonials.filter((t) => t.program === "Youth Empowerment");

  return (
    <>
      <Hero
        title="Youth Empowerment"
        subtitle="Through Sports & Education"
        description="Building confidence, discipline, and opportunity for the next generation through athletics, academic support, and mentorship."
      />

      {/* Overview */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-neutral-500">
              Our youth empowerment programs serve young people ages 8-18, providing a safe
              and supportive environment where they can develop athletic skills, strengthen
              academics, and build the character traits that lead to lifelong success. Every
              program is free of charge, removing financial barriers so every child can participate.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {programStats.youth.map((stat) => (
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

      {/* Sports Programs */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Athletics"
            title="Sports Programs"
            description="Competitive and recreational sports programs that teach teamwork, discipline, and healthy habits."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sportsPrograms.map((sport) => (
              <Card key={sport.name} hover>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
                  <Trophy className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-neutral-900">{sport.name}</h3>
                <p className="mt-2 text-sm text-neutral-500">{sport.description}</p>
                <div className="mt-4">
                  <Badge variant="secondary">{sport.season}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Academics"
            title="Education Initiatives"
            description="Academic support and enrichment programs that prepare youth for college, careers, and beyond."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {educationPrograms.map((program, i) => {
              const icons = [BookOpen, Star, GraduationCap, Users];
              const Icon = icons[i];
              return (
                <Card key={program.name} hover className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-neutral-900">{program.name}</h3>
                    <p className="mt-1 text-sm text-neutral-500">{program.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      {youthTestimonials.length > 0 && (
        <section className="relative overflow-hidden bg-primary py-24">
          {/* Floating blob shapes for atmosphere */}
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-6">
            <SectionHeading
              title="Success Stories"
              dark
            />
            <div className="grid gap-8 md:grid-cols-2">
              {youthTestimonials.map((t) => (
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

      {/* How to Join */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading
              label="Join Us"
              title="Get Your Child Involved"
              description="Registration is open year-round and all programs are free."
            />
            <div className="space-y-4 text-left">
              <Card className="flex items-center gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">1</div>
                <p className="text-neutral-700">Contact us or visit our community center to learn about current programs and schedules.</p>
              </Card>
              <Card className="flex items-center gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">2</div>
                <p className="text-neutral-700">Complete a registration form (parent/guardian signature required for minors).</p>
              </Card>
              <Card className="flex items-center gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">3</div>
                <p className="text-neutral-700">Show up, participate, and watch your young person grow!</p>
              </Card>
            </div>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact">
                <Button size="lg">
                  <Calendar className="h-4 w-4" />
                  Enroll Your Child
                </Button>
              </Link>
              <Link href="/get-involved#volunteer">
                <Button variant="outline" size="lg">
                  <Users className="h-4 w-4" />
                  Volunteer as a Coach
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
