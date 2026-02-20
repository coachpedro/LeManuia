import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamMembers } from "@/data/team";
import { User } from "lucide-react";

export function TeamGrid() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Our Team"
          title="Meet the People Behind Le Manuia"
          description="Our dedicated team brings experience, passion, and heart to everything we do."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 transition-all duration-300 group-hover:from-primary/20 group-hover:to-accent/20">
                <User className="h-12 w-12 text-primary/60 transition-colors group-hover:text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-neutral-900">{member.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-secondary">{member.role}</p>
              <p className="mt-3 text-sm text-neutral-500 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
