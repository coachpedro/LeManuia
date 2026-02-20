"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const testimonial = testimonials[current];

  return (
    <section className="gradient-mesh-warm py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Testimonials"
          title="Stories from Our Community"
          description="Hear from the people whose lives have been transformed through our programs."
        />
        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-2xl bg-white p-10 shadow-lg shadow-neutral-200/30 border border-neutral-100 sm:p-14">
            {/* Large decorative quote */}
            <div className="absolute -top-4 left-10 font-heading text-8xl font-bold text-secondary/15 leading-none select-none" aria-hidden="true">
              &ldquo;
            </div>
            <div className="relative">
              <blockquote className="font-heading text-xl leading-relaxed text-neutral-800 sm:text-2xl font-light italic">
                {testimonial.quote}
              </blockquote>
              <div className="mt-10 flex items-center justify-between">
                <div>
                  <p className="font-heading text-lg font-semibold text-neutral-900">{testimonial.name}</p>
                  <p className="mt-0.5 text-sm text-neutral-500">{testimonial.role}</p>
                </div>
                <Badge variant="primary">{testimonial.program}</Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-all duration-200 hover:bg-primary hover:text-white hover:border-primary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-secondary" : "w-2 bg-neutral-300 hover:bg-neutral-400"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-all duration-200 hover:bg-primary hover:text-white hover:border-primary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
