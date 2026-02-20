import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  variant?: "default" | "flat" | "featured" | "glass";
}

const variantStyles = {
  default: "bg-white rounded-2xl p-6 shadow-sm shadow-neutral-200/60 border border-neutral-100",
  flat: "bg-neutral-50 rounded-2xl p-6 border border-neutral-100",
  featured: "bg-white rounded-2xl p-6 shadow-md shadow-neutral-200/40 border-l-4 border-l-secondary border border-neutral-100",
  glass: "bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20",
};

export function Card({ className, hover = false, variant = "default", children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        variantStyles[variant],
        hover && "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-200/50",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
