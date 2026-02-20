import Link from "next/link";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { upcomingEvents } from "@/data/events";

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

interface EventListProps {
  limit?: number;
  showHeading?: boolean;
}

export function EventList({ limit, showHeading = true }: EventListProps) {
  const events = limit ? upcomingEvents.slice(0, limit) : upcomingEvents;

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {showHeading && (
          <div className="mb-14 flex items-end justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-secondary/40" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Events</span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-neutral-900 sm:text-4xl">
                Upcoming Events
              </h2>
            </div>
            {limit && (
              <Link
                href="/events"
                className="hidden items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-light sm:flex"
              >
                View All Events <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.id} hover>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-primary text-white">
                  <span className="text-lg font-bold leading-none">
                    {new Date(event.date + "T00:00:00").getDate()}
                  </span>
                  <span className="text-[10px] uppercase mt-0.5">
                    {new Date(event.date + "T00:00:00").toLocaleDateString("en-US", { month: "short" })}
                  </span>
                </div>
                <div>
                  <Badge variant="primary">{event.type}</Badge>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-neutral-900">
                    {event.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-neutral-600 line-clamp-2">
                {event.description}
              </p>
              <div className="mt-4 space-y-1.5 text-sm text-neutral-500">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" />
                  {event.time}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" />
                  {event.location}
                </div>
              </div>
              <Link
                href={event.registrationUrl}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light transition-colors"
              >
                Register <ArrowRight className="h-3 w-3" />
              </Link>
            </Card>
          ))}
        </div>
        {limit && (
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/events"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
            >
              View All Events <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
