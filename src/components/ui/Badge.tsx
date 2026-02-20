import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "neutral";
  className?: string;
}

const variants = {
  primary: "bg-primary/15 text-primary font-semibold",
  secondary: "bg-secondary/15 text-secondary font-semibold",
  accent: "bg-accent/15 text-accent font-semibold",
  neutral: "bg-neutral-200 text-neutral-600 font-medium",
};

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
