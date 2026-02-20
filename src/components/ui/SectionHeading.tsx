import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <div className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center"
        )}>
          <span className={cn(
            "h-px w-8",
            dark ? "bg-white/30" : "bg-secondary/40"
          )} />
          <span className={cn(
            "text-xs font-bold uppercase tracking-[0.2em]",
            dark ? "text-secondary-light" : "text-secondary"
          )}>
            {label}
          </span>
          <span className={cn(
            "h-px w-8",
            dark ? "bg-white/30" : "bg-secondary/40"
          )} />
        </div>
      )}
      <h2 className={cn(
        "font-heading text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-tight",
        dark ? "text-white" : "text-neutral-900"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "mx-auto mt-5 max-w-2xl text-lg leading-relaxed",
          dark ? "text-white/70" : "text-neutral-500"
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
