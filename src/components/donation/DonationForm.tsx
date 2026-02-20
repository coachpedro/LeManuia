"use client";

import { useState } from "react";
import { AmountSelector } from "./AmountSelector";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Heart, CheckCircle, CreditCard } from "lucide-react";

export function DonationForm() {
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleCustomChange(value: string) {
    setCustomAmount(value);
    const num = parseInt(value);
    if (num > 0) setAmount(num);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (amount <= 0) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
          <CheckCircle className="h-8 w-8 text-accent" />
        </div>
        <h3 className="mt-6 font-heading text-2xl font-semibold text-neutral-900">
          Thank You for Your Generosity!
        </h3>
        <p className="mt-3 text-neutral-500">
          Your ${amount} {frequency === "monthly" ? "monthly " : ""}donation will make a real
          difference in our community.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setSubmitted(false);
            setAmount(50);
            setCustomAmount("");
          }}
        >
          Make Another Donation
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Frequency Toggle */}
      <div className="flex rounded-lg bg-neutral-100 p-1">
        <button
          type="button"
          onClick={() => setFrequency("one-time")}
          className={`flex-1 rounded-md py-2.5 text-sm font-semibold transition-all duration-200 ${
            frequency === "one-time"
              ? "bg-white text-neutral-900 shadow-sm"
              : "text-neutral-500 hover:text-neutral-700"
          }`}
        >
          One-Time
        </button>
        <button
          type="button"
          onClick={() => setFrequency("monthly")}
          className={`flex-1 rounded-md py-2.5 text-sm font-semibold transition-all duration-200 ${
            frequency === "monthly"
              ? "bg-white text-neutral-900 shadow-sm"
              : "text-neutral-500 hover:text-neutral-700"
          }`}
        >
          Monthly
        </button>
      </div>

      {/* Amount */}
      <AmountSelector
        amount={amount}
        customAmount={customAmount}
        onSelect={(val) => {
          setAmount(val);
          setCustomAmount("");
        }}
        onCustomChange={handleCustomChange}
      />

      {/* Donor Info */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="First Name" placeholder="First name" required />
        <Input label="Last Name" placeholder="Last name" required />
      </div>
      <Input label="Email" type="email" placeholder="you@example.com" required />

      {/* Payment Placeholder */}
      <div className="rounded-lg border-2 border-dashed border-neutral-200 p-6 text-center">
        <CreditCard className="mx-auto h-8 w-8 text-neutral-300" />
        <p className="mt-2 text-sm text-neutral-500">
          Stripe Elements payment form will appear here.
        </p>
        <p className="mt-1 text-xs text-neutral-400">
          Configure your Stripe keys in .env.local to enable live payments.
        </p>
      </div>

      <Button type="submit" variant="secondary" size="lg" className="w-full" disabled={loading || amount <= 0}>
        <Heart className="h-4 w-4" />
        {loading
          ? "Processing..."
          : `Donate $${amount}${frequency === "monthly" ? "/month" : ""}`}
      </Button>

      <p className="text-center text-xs text-neutral-400">
        Le Manuia is a 501(c)(3) nonprofit. Your donation is tax-deductible.
      </p>
    </form>
  );
}
