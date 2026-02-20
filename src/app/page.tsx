import { Hero } from "@/components/sections/Hero";
import { ProgramCards } from "@/components/sections/ProgramCards";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Testimonials } from "@/components/sections/Testimonials";
import { CallToAction } from "@/components/sections/CallToAction";
import { EventList } from "@/components/sections/EventList";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";

export default function HomePage() {
  return (
    <>
      <Hero
        variant="home"
        subtitle="Community Development & Youth Empowerment"
        title="Building Stronger Futures, Together"
        description="Le Manuia empowers communities through youth development, minority homeownership support, and housing stability — creating lasting change for families and generations to come."
        primaryCta={{ label: "Our Programs", href: "#programs" }}
        secondaryCta={{ label: "Donate Now", href: "/get-involved" }}
      />

      {/* Mission Bar */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-heading text-xl leading-relaxed text-neutral-600 sm:text-2xl font-light">
            <span className="font-semibold text-primary">Le Manuia</span> means{" "}
            <span className="italic text-secondary">&ldquo;the good life&rdquo;</span> — and that&apos;s what we
            strive to build for every family in our community. Through sports, education,
            financial empowerment, and housing support, we create pathways to opportunity
            and stability.
          </p>
        </div>
      </section>

      <div id="programs">
        <ProgramCards />
      </div>

      <ImpactStats />

      <Testimonials />

      <CallToAction />

      <EventList limit={3} />

      <NewsletterSignup />
    </>
  );
}
