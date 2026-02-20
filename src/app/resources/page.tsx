"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { resources, faqs, type ResourceCategory } from "@/data/resources";
import {
  FileText,
  Wrench,
  ExternalLink,
  ChevronDown,
  BookOpen,
  Download,
  Link as LinkIcon,
} from "lucide-react";
import Link from "next/link";

const categories: ("All" | ResourceCategory)[] = [
  "All",
  "Financial Literacy",
  "Housing",
  "Youth Development",
  "Community Services",
];

const typeIcons = {
  Guide: FileText,
  Tool: Wrench,
  Link: ExternalLink,
};

const typeBadgeVariant = {
  Guide: "primary" as const,
  Tool: "accent" as const,
  Link: "secondary" as const,
};

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-neutral-200">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-heading font-semibold text-neutral-900 pr-4">{question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="pb-5 text-neutral-500 leading-relaxed">{answer}</div>
      )}
    </div>
  );
}

export default function ResourcesPage() {
  const [category, setCategory] = useState<"All" | ResourceCategory>("All");

  const filtered =
    category === "All"
      ? resources
      : resources.filter((r) => r.category === category);

  return (
    <>
      <Hero
        title="Resources"
        subtitle="Tools & Guides"
        description="Free guides, tools, and links to help you on your journey — from financial literacy to housing support."
      />

      {/* Resource Library */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Category Tabs */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-primary text-white"
                    : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Resource Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource) => {
              const Icon = typeIcons[resource.type];
              return (
                <Card key={resource.id} hover>
                  <div className="flex items-center justify-between">
                    <Badge variant={typeBadgeVariant[resource.type]}>{resource.type}</Badge>
                    <Icon className="h-4 w-4 text-neutral-400" />
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-neutral-900">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    {resource.description}
                  </p>
                  <Link
                    href={resource.url}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-light"
                  >
                    {resource.type === "Guide" && (
                      <>
                        <Download className="h-3 w-3" /> Download Guide
                      </>
                    )}
                    {resource.type === "Tool" && (
                      <>
                        <Wrench className="h-3 w-3" /> Open Tool
                      </>
                    )}
                    {resource.type === "Link" && (
                      <>
                        <LinkIcon className="h-3 w-3" /> Visit Resource
                      </>
                    )}
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="FAQ"
            title="Frequently Asked Questions"
            description="Answers to the most common questions about our programs and services."
          />
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-white p-6 shadow-sm shadow-neutral-200/60 border border-neutral-100 sm:p-8">
              {faqs.map((faq) => (
                <FaqItem key={faq.question} {...faq} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="External Resources"
            title="Helpful Links"
            description="Trusted external resources from government agencies and partner organizations."
          />
          <div className="mx-auto max-w-3xl grid gap-4">
            {[
              { name: "HUD Homeownership Resources", description: "U.S. Department of Housing and Urban Development homebuyer tools and information.", url: "#" },
              { name: "AnnualCreditReport.com", description: "The only authorized source for free credit reports from all three bureaus.", url: "#" },
              { name: "2-1-1 Resource Hotline", description: "Dial 2-1-1 to connect with local community resources for housing, food, and more.", url: "#" },
              { name: "Consumer Financial Protection Bureau", description: "Tools and guides for managing money, credit, and navigating financial decisions.", url: "#" },
            ].map((link) => (
              <Card key={link.name} hover className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-heading font-semibold text-neutral-900">{link.name}</h4>
                  <p className="text-sm text-neutral-500">{link.description}</p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-neutral-400" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
