"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProgramsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 shadow-sm shadow-neutral-200/60 backdrop-blur-md"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" aria-label="Le Manuia home">
          <div className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg font-heading text-lg font-bold transition-colors duration-300",
            isTransparent
              ? "bg-white/15 text-white backdrop-blur-sm"
              : "bg-primary text-white"
          )}>
            LM
          </div>
          <span className={cn(
            "font-heading text-xl font-bold transition-colors duration-300",
            isTransparent ? "text-white" : "text-neutral-900"
          )}>
            Le Manuia
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProgramsOpen(!programsOpen)}
                  className={cn(
                    "flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
                    pathname.startsWith("/programs")
                      ? isTransparent ? "text-white" : "text-primary"
                      : isTransparent
                        ? "text-white/80 hover:text-white hover:bg-white/10"
                        : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50"
                  )}
                  aria-expanded={programsOpen}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      programsOpen && "rotate-180"
                    )}
                  />
                </button>
                {programsOpen && (
                  <div className="absolute left-0 top-full mt-2 w-80 rounded-xl bg-white p-2 shadow-xl shadow-neutral-200/50 border border-neutral-100 animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "block rounded-lg px-4 py-3 transition-colors hover:bg-sand",
                          pathname === child.href && "bg-sand"
                        )}
                      >
                        <div className="text-sm font-semibold text-neutral-900">{child.label}</div>
                        <div className="mt-0.5 text-xs text-neutral-500">{child.description}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
                  pathname === item.href
                    ? isTransparent ? "text-white" : "text-primary"
                    : isTransparent
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/get-involved"
            className={cn(
              "rounded-lg px-6 py-2.5 text-sm font-semibold transition-all duration-200",
              isTransparent
                ? "bg-white text-primary hover:bg-white/90 shadow-sm"
                : "bg-secondary text-white hover:bg-secondary-light shadow-sm shadow-secondary/20"
            )}
          >
            Donate
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            "rounded-lg p-2 transition-colors lg:hidden",
            isTransparent
              ? "text-white hover:bg-white/10"
              : "text-neutral-600 hover:bg-neutral-100"
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-neutral-100 bg-white lg:hidden animate-fade-in">
          <div className="mx-auto max-w-7xl space-y-1 px-6 py-4">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() => setProgramsOpen(!programsOpen)}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50"
                    aria-expanded={programsOpen}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        programsOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {programsOpen && (
                    <div className="ml-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-lg px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "block rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "text-primary bg-sand"
                      : "text-neutral-600 hover:bg-neutral-50"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-4">
              <Link
                href="/get-involved"
                className="block rounded-lg bg-secondary px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-secondary-light"
              >
                Donate
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
