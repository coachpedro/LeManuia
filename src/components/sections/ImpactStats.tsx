"use client";

import { useEffect, useRef, useState } from "react";
import { impactStats } from "@/data/stats";

function useCountUp(target: number, duration = 2000, startCounting: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, startCounting]);

  return count;
}

function StatItem({ label, value, suffix, index }: { label: string; value: number; suffix: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(value, 2000, visible);

  return (
    <div
      ref={ref}
      className="text-center animate-fade-up"
      style={{ animationDelay: `${index * 150}ms`, animationPlayState: visible ? "running" : "paused" }}
    >
      <p className="font-heading text-5xl font-semibold text-white sm:text-6xl">
        {count.toLocaleString()}
        <span className="text-secondary-light">{suffix}</span>
      </p>
      <p className="mt-3 text-sm font-medium text-white/50">{label}</p>
    </div>
  );
}

export function ImpactStats() {
  return (
    <section className="relative overflow-hidden gradient-mesh-ocean grain py-24">
      {/* Floating shapes */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-20 right-1/4 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-3xl animate-float-slow" />
        <div className="absolute -bottom-20 left-1/4 h-[250px] w-[250px] rounded-full bg-accent/10 blur-3xl animate-float-slower" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/30" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary-light">Impact</span>
            <span className="h-px w-8 bg-white/30" />
          </div>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-[2.75rem]">
            Our Impact in Numbers
          </h2>
          <p className="mt-5 text-lg text-white/50">
            Every number represents a life changed, a family empowered, a community strengthened.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          {impactStats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
