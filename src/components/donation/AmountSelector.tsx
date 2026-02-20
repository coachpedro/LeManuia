"use client";

import { cn } from "@/lib/utils";
import { DONATION_AMOUNTS } from "@/lib/constants";

interface AmountSelectorProps {
  amount: number;
  customAmount: string;
  onSelect: (amount: number) => void;
  onCustomChange: (value: string) => void;
}

export function AmountSelector({
  amount,
  customAmount,
  onSelect,
  onCustomChange,
}: AmountSelectorProps) {
  const isCustom = !DONATION_AMOUNTS.find((d) => d.value === amount);
  const currentImpact = DONATION_AMOUNTS.find((d) => d.value === amount)?.impact;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {DONATION_AMOUNTS.map((d) => (
          <button
            key={d.value}
            type="button"
            onClick={() => onSelect(d.value)}
            className={cn(
              "rounded-lg border-2 px-4 py-3 text-center font-semibold transition-all duration-200",
              amount === d.value
                ? "border-secondary bg-secondary/10 text-secondary"
                : "border-neutral-200 text-neutral-700 hover:border-secondary/40"
            )}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Custom amount */}
      <div className="mt-4">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">$</span>
          <input
            type="number"
            min="1"
            placeholder="Other amount"
            value={customAmount}
            onChange={(e) => onCustomChange(e.target.value)}
            className={cn(
              "w-full rounded-lg border-2 py-3 pl-8 pr-4 text-sm transition-all focus:outline-none",
              isCustom && amount > 0
                ? "border-secondary bg-secondary/10"
                : "border-neutral-200 focus:border-secondary"
            )}
          />
        </div>
      </div>

      {/* Impact message */}
      {currentImpact && (
        <p className="mt-3 text-sm text-accent font-medium">
          {currentImpact}
        </p>
      )}
    </div>
  );
}
