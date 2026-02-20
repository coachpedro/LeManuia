import Link from "next/link";
import { Users, Home, Shield, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { programPillars } from "@/data/programs";

const iconMap = {
  Users,
  Home,
  Shield,
};

const colorMap = {
  secondary: {
    border: "border-t-secondary",
    bg: "bg-secondary/10",
    text: "text-secondary",
    hoverBg: "group-hover:bg-secondary",
    hoverText: "group-hover:text-white",
  },
  accent: {
    border: "border-t-accent",
    bg: "bg-accent/10",
    text: "text-accent",
    hoverBg: "group-hover:bg-accent",
    hoverText: "group-hover:text-white",
  },
  primary: {
    border: "border-t-primary",
    bg: "bg-primary/10",
    text: "text-primary",
    hoverBg: "group-hover:bg-primary",
    hoverText: "group-hover:text-white",
  },
};

export function ProgramCards() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Our Programs"
          title="Three Pillars of Community Impact"
          description="We empower communities through targeted programs that address the most pressing needs of the families we serve."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {programPillars.map((program, i) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap];
            const colors = colorMap[program.color];
            return (
              <Link key={program.id} href={program.href} className="group">
                <div className={`flex h-full flex-col rounded-2xl bg-white p-7 border border-neutral-100 border-t-4 ${colors.border} shadow-sm shadow-neutral-200/40 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:shadow-neutral-200/50`}>
                  <div
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg transition-all duration-300 ${colors.bg} ${colors.text} ${colors.hoverBg} ${colors.hoverText}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-neutral-900">
                    {program.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-neutral-400">
                    {program.tagline}
                  </p>
                  <p className="mt-4 flex-grow text-[15px] leading-relaxed text-neutral-600">
                    {program.description}
                  </p>
                  <div className="mt-7 flex items-center justify-between border-t border-neutral-100 pt-5">
                    <div>
                      <p className="font-heading text-2xl font-semibold text-neutral-900">{program.stats.value}</p>
                      <p className="text-xs text-neutral-500">{program.stats.label}</p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-primary transition-all duration-200 group-hover:gap-2.5 group-hover:text-primary-light">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
