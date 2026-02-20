"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
import { upcomingEvents } from "@/data/events";
import { Calendar, Clock, MapPin, ArrowRight, Filter } from "lucide-react";
import Link from "next/link";

const eventTypes = ["All", "Workshop", "Sports Event", "Community Event", "Fundraiser"];

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function EventsPage() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? upcomingEvents
    : upcomingEvents.filter((e) => e.type === filter);

  return (
    <>
      <Hero
        title="Events"
        subtitle="What's Happening"
        description="Workshops, sports events, community gatherings, and fundraisers — find out what's coming up and join us."
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filters */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <Filter className="h-4 w-4 text-neutral-500" />
            {eventTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  filter === type
                    ? "bg-primary text-white"
                    : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Event List */}
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-neutral-500">
              No events found for this filter. Check back soon!
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map((event) => (
                <Card key={event.id} hover className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  {/* Date Badge */}
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-white">
                    <span className="text-2xl font-semibold">
                      {new Date(event.date + "T00:00:00").getDate()}
                    </span>
                    <span className="text-xs uppercase">
                      {new Date(event.date + "T00:00:00").toLocaleDateString("en-US", { month: "short" })}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="primary">{event.type}</Badge>
                      <Badge variant="neutral">{event.program}</Badge>
                    </div>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-neutral-900">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-neutral-500">{event.description}</p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-neutral-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(event.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={event.registrationUrl}
                    className="inline-flex items-center gap-1 rounded-lg bg-secondary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-secondary/90 self-start"
                  >
                    Register <ArrowRight className="h-3 w-3" />
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Host an Event */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-neutral-900">
              Want to Host an Event With Us?
            </h2>
            <p className="mt-4 text-neutral-500">
              Whether it&apos;s a community workshop, fundraiser, or awareness event —
              we&apos;d love to partner with you. Reach out to discuss collaboration opportunities.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
