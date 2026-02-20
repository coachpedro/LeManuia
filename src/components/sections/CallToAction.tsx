import Link from "next/link";
import { Heart, HandHeart, ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Donate */}
          <div className="relative overflow-hidden rounded-2xl bg-secondary p-10 sm:p-12">
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-xl" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-7 font-heading text-2xl font-semibold text-white">
                Make a Donation
              </h3>
              <p className="mt-3 text-white/75 leading-relaxed">
                Your generosity fuels our mission. Every dollar directly supports youth programs,
                homeownership pathways, and housing stability services.
              </p>
              <Link
                href="/get-involved"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-secondary transition-all duration-200 hover:bg-white/90 shadow-sm"
              >
                Donate Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Volunteer */}
          <div className="relative overflow-hidden rounded-2xl bg-accent p-10 sm:p-12">
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-xl" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                <HandHeart className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-7 font-heading text-2xl font-semibold text-white">
                Volunteer With Us
              </h3>
              <p className="mt-3 text-white/75 leading-relaxed">
                Share your time and talents. Coach a team, mentor a student, lead a workshop, or help
                families navigate the path to stability.
              </p>
              <Link
                href="/get-involved#volunteer"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-accent transition-all duration-200 hover:bg-white/90 shadow-sm"
              >
                Get Involved <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
