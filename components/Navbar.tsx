"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "HOME", href: "#", active: true },
  { label: "SOLUTIONS", href: "#solutions" },
  { label: "TECH STACK", href: "#tech-stack" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-dark-bg/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 text-lg font-bold tracking-widest text-text-primary uppercase">
          <svg className="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5l-10-5v3.5l10 5 10-5v-3.5l-10 5zm0 5l-10-5v3.5l10 5 10-5v-3.5l-10 5z" />
          </svg>
          The Correct Steps
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors duration-200 ${
                    link.active
                      ? "text-accent border-b-2 border-accent pb-1"
                      : "text-text-primary hover:text-accent"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          
          <a
            href="#contact"
            className="text-sm tracking-wide text-text-primary hover:text-accent transition-colors duration-200"
          >
            CONSULT AN EXPERT
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-text-primary transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-text-primary transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-text-primary transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-border transition-all duration-300 md:hidden ${
          open ? "max-h-80" : "max-h-0 border-t-0"
        }`}
      >
        <ul className="flex flex-col gap-4 px-6 py-6">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm tracking-wide ${
                  link.active
                    ? "text-accent"
                    : "text-text-primary hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-block text-sm tracking-wide text-text-primary hover:text-accent"
            >
              CONSULT AN EXPERT
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
