"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    // Simulate submission — replace with real endpoint later
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1200);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg border border-gold/30 bg-surface/50 p-10 text-center md:p-14">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-gold/40">
          <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-gold" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mb-3 font-[family-name:var(--font-cormorant)] text-3xl font-light">
          Thank You
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          We&apos;ve received your inquiry and a member of our team will be in
          touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl border border-border-subtle bg-surface/30 p-8 md:p-12"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="group">
          <label
            htmlFor="firstName"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            First Name <span className="text-gold">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="w-full border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-gold/50"
            placeholder="John"
          />
        </div>
        <div>
          <label
            htmlFor="lastName"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            Last Name <span className="text-gold">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="w-full border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-gold/50"
            placeholder="Doe"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            Email <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-gold/50"
            placeholder="john@company.com"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-gold/50"
            placeholder="(555) 123-4567"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="company"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            Company / Brand Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-gold/50"
            placeholder="Your franchise or company name"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="interest"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            I&apos;m interested in <span className="text-gold">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            required
            className="w-full appearance-none border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold/50"
          >
            <option value="">Select a service...</option>
            <option value="consulting">Franchise Consulting (iFranchise Group)</option>
            <option value="marketing">Digital Marketing & Lead Gen (TopFire Media)</option>
            <option value="development">Franchise Development & Sales (FranDevCo)</option>
            <option value="full-spectrum">Full Spectrum — All Services</option>
            <option value="other">Other / Not Sure</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.25em] text-muted"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full resize-none border border-border-subtle bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/40 focus:border-gold/50"
            placeholder="Tell us about your franchise goals..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-gold px-10 py-4 text-xs font-medium uppercase tracking-[0.25em] text-background transition-all hover:bg-gold-light disabled:opacity-60 sm:w-auto"
      >
        {sending ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin border-2 border-background/30 border-t-background rounded-full" />
            Sending...
          </>
        ) : (
          <>
            Request Consultation
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>

      <p className="mt-4 text-[11px] text-muted/60">
        Your information is confidential and will never be shared with third parties.
      </p>
    </form>
  );
}
