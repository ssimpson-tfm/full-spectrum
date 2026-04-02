"use client";

import { useState } from "react";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-foreground"
        aria-label="Toggle menu"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          {open ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M4 8h16M4 16h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-border-subtle bg-background/95 backdrop-blur-xl">
          <div className="flex flex-col gap-1 px-6 py-4">
            <a
              href="#about"
              onClick={() => setOpen(false)}
              className="py-3 text-sm uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
            >
              About
            </a>
            <a
              href="#companies"
              onClick={() => setOpen(false)}
              className="py-3 text-sm uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
            >
              Companies
            </a>
            <a
              href="#recognition"
              onClick={() => setOpen(false)}
              className="py-3 text-sm uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
            >
              Recognition
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 border border-gold/40 px-5 py-3 text-center text-sm uppercase tracking-[0.2em] text-gold transition-all hover:border-gold hover:bg-gold/10"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
