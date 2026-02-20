import Link from "next/link";
import { cn } from "@/lib/utils";

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "home" | "page";
  className?: string;
}

export function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  variant = "page",
  className,
}: HeroProps) {
  if (variant === "home") {
    return (
      <section
        className={cn(
          "relative min-h-[100vh] flex items-center overflow-hidden gradient-mesh-hero grain",
          className
        )}
      >
        {/* Floating organic shapes */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-20 -right-20 h-[500px] w-[500px] rounded-full bg-secondary/15 blur-3xl animate-float-slow" />
          <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl animate-float-slower" />
          <div className="absolute top-1/3 right-1/4 h-[300px] w-[300px] rounded-full bg-coral/10 blur-3xl animate-float-slow" style={{ animationDelay: "7s" }} />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px"
          }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-32">
          <div className="mx-auto max-w-3xl text-center">
            {subtitle && (
              <span className="mb-6 inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm border border-white/10 animate-fade-up">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                {subtitle}
              </span>
            )}
            <h1 className="font-heading text-5xl font-semibold leading-[1.1] text-white sm:text-6xl lg:text-7xl animate-fade-up delay-100">
              {title}
            </h1>
            {description && (
              <p className="mt-8 text-lg leading-relaxed text-white/70 sm:text-xl animate-fade-up delay-200">
                {description}
              </p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-up delay-300">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center rounded-lg bg-secondary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-secondary/25 transition-all duration-200 hover:bg-secondary-light hover:shadow-xl hover:shadow-secondary/30 active:scale-[0.98]"
                  >
                    {primaryCta.label}
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-white/30"
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in delay-500">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-widest text-white/40">Scroll</span>
            <div className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={cn("relative overflow-hidden gradient-mesh-ocean grain pt-32 pb-20", className)}>
      {/* Floating shapes */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 -right-32 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[250px] w-[250px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        {subtitle && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-sm border border-white/10">
            {subtitle}
          </span>
        )}
        <h1 className="font-heading text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/65 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
