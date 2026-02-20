import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Heart } from "lucide-react";
import { SITE_NAME, CONTACT, SOCIAL_LINKS } from "@/lib/constants";

const footerLinks = {
  Programs: [
    { label: "Youth Empowerment", href: "/programs/youth-empowerment" },
    { label: "Homeownership & Credit", href: "/programs/homeownership" },
    { label: "Housing Stability", href: "/programs/housing-stability" },
  ],
  Organization: [
    { label: "About Us", href: "/about" },
    { label: "Our Impact", href: "/impact" },
    { label: "Events", href: "/events" },
    { label: "Resources", href: "/resources" },
  ],
  "Get Involved": [
    { label: "Donate", href: "/get-involved" },
    { label: "Volunteer", href: "/get-involved#volunteer" },
    { label: "Partner With Us", href: "/get-involved#partners" },
    { label: "Contact", href: "/contact" },
  ],
};

const socialIcons = [
  { icon: Facebook, href: SOCIAL_LINKS.facebook, label: "Facebook" },
  { icon: Instagram, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { icon: Twitter, href: SOCIAL_LINKS.twitter, label: "Twitter" },
  { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { icon: Youtube, href: SOCIAL_LINKS.youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative bg-navy text-neutral-300" role="contentinfo">
      {/* Organic top divider */}
      <div className="organic-divider-top">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 48V24C180 8 360 0 540 8C720 16 900 40 1080 40C1260 40 1380 32 1440 24V48H0Z" fill="var(--color-navy)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12">
        {/* Top Section */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 font-heading text-lg font-bold text-white">
                LM
              </div>
              <span className="font-heading text-xl font-bold text-white">
                {SITE_NAME}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              Empowering communities through youth development, minority homeownership,
              and housing stability. Together, we build stronger futures.
            </p>
            {/* Social Icons */}
            <div className="mt-6 flex gap-2.5">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-neutral-400 transition-all duration-200 hover:bg-secondary hover:text-white"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/60">
                {title}
              </h3>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Bar */}
        <div className="mt-14 rounded-xl bg-white/5 border border-white/10 p-6">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Get in Touch</p>
              <p className="mt-1 text-sm text-neutral-400">
                {CONTACT.email} &bull; {CONTACT.phone}
              </p>
            </div>
            <Link
              href="/contact"
              className="rounded-lg bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20 border border-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            501(c)(3) nonprofit organization.
          </p>
          <p className="mt-2 flex items-center gap-1 text-xs text-neutral-500 md:mt-0">
            Built with <Heart className="h-3 w-3 text-coral" /> for the community
          </p>
        </div>
      </div>
    </footer>
  );
}
