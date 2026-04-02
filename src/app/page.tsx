import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CountUp } from "@/components/count-up";
import { ContactForm } from "@/components/contact-form";
import { MobileNav } from "@/components/mobile-nav";

function DiamondIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M12 2L22 12L12 22L2 12Z" />
    </svg>
  );
}

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CompanyCard({
  number,
  name,
  tagline,
  description,
  services,
  href,
  accent,
  logo,
  logoWidth,
  logoHeight,
  logoInvert = true,
}: {
  number: string;
  name: string;
  tagline: string;
  description: string;
  services: string[];
  href: string;
  accent: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoInvert?: boolean;
}) {
  return (
    <ScrollReveal>
      <div className="group relative border border-border-subtle bg-surface/50 p-8 transition-all duration-500 hover:border-gold/20 hover:bg-surface-light/80 md:p-12 lg:p-16">
        {/* Logo + Number — right side on desktop */}
        <div className="absolute right-8 top-8 flex flex-col items-end gap-4 md:right-12 lg:right-16">
          <div className="font-[family-name:var(--font-cormorant)] text-7xl font-light text-border-subtle transition-colors duration-500 group-hover:text-gold/10 md:text-8xl lg:text-9xl">
            {number}
          </div>
          <div className="hidden md:block">
            <Image
              src={logo}
              alt={`${name} logo`}
              width={logoWidth}
              height={logoHeight}
              className={`opacity-30 transition-opacity duration-500 group-hover:opacity-60 ${logoInvert ? "brightness-0 invert" : ""}`}
            />
          </div>
        </div>

        <div className="relative z-10">
          <div
            className="mb-6 inline-block border px-4 py-1.5 text-[10px] uppercase tracking-[0.3em]"
            style={{ borderColor: accent, color: accent }}
          >
            {tagline}
          </div>

          <h3 className="mb-6 font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight tracking-tight md:text-5xl">
            {name}
          </h3>

          <p className="mb-10 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {description}
          </p>

          <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-center gap-3 text-sm text-foreground/70"
              >
                <DiamondIcon className="h-2.5 w-2.5 shrink-0 text-gold/60" />
                {service}
              </div>
            ))}
          </div>

          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
          >
            Visit {name}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Home() {
  return (
    <main>
      {/* ── Navigation ────────────────────────────────────── */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 md:px-12">
          <div className="flex items-center gap-2 sm:gap-3">
            <DiamondIcon className="h-4 w-4 text-gold sm:h-5 sm:w-5" />
            <span className="text-xs font-medium uppercase tracking-[0.15em] sm:text-sm sm:tracking-[0.2em]">
              Full Spectrum
            </span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#about" className="text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground">About</a>
            <a href="#companies" className="text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground">Companies</a>
            <a href="#recognition" className="text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground">Recognition</a>
            <a href="#contact" className="border border-gold/40 px-5 py-2 text-xs uppercase tracking-[0.2em] text-gold transition-all hover:border-gold hover:bg-gold/10">Get Started</a>
          </div>
          <MobileNav />
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.03] blur-[120px]" />
        </div>

        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl">
          <div className="absolute bottom-0 left-1/4 top-0 w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
          <div className="absolute bottom-0 left-1/2 top-0 w-px bg-gradient-to-b from-transparent via-border-subtle/50 to-transparent" />
          <div className="absolute bottom-0 left-3/4 top-0 w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="animate-fade-up mb-8 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gold/40" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
              An L2 Capital Portfolio Company
            </span>
            <div className="h-px w-12 bg-gold/40" />
          </div>

          <h1 className="animate-fade-up delay-200 font-[family-name:var(--font-cormorant)] text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl">
            The Definitive
            <br />
            <span className="italic text-gold">Franchise</span> Growth
            <br />
            Ecosystem
          </h1>

          <p className="animate-fade-up delay-400 mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Three industry-leading firms. One unified vision. State-of-the-art
            consulting, marketing, and development services for emerging and
            established franchisors.
          </p>

          <div className="animate-fade-up delay-600 mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-background transition-all hover:bg-gold-light"
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#companies"
              className="inline-flex items-center gap-3 border border-border-subtle px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground/80 transition-all hover:border-gold/30 hover:text-foreground"
            >
              Explore Our Companies
            </a>
          </div>

          <div className="animate-fade-up delay-800 mt-20">
            <div className="mx-auto h-12 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── Logo Strip ────────────────────────────────────── */}
      <section className="border-b border-border-subtle py-10 md:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-10 px-6 sm:flex-row sm:gap-12 md:gap-20 md:px-12">
          <ScrollReveal delay={0} direction="fade">
            <Link href="https://www.ifranchisegroup.com/" target="_blank" rel="noopener noreferrer" className="block opacity-50 transition-opacity duration-300 hover:opacity-90">
              <Image src="/logos/ifranchise-group.svg" alt="iFranchise Group" width={130} height={67} className="brightness-0 invert md:w-[150px]" />
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={150} direction="fade">
            <Link href="https://topfiremedia.com/" target="_blank" rel="noopener noreferrer" className="block opacity-50 transition-opacity duration-300 hover:opacity-90">
              <Image src="/logos/topfire-media-white.png" alt="TopFire Media" width={140} height={42} className="md:w-[160px]" />
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={300} direction="fade">
            <Link href="https://www.frandev.co/" target="_blank" rel="noopener noreferrer" className="block opacity-50 transition-opacity duration-300 hover:opacity-90">
              <Image src="/logos/frandevco.svg" alt="FranDevCo" width={140} height={74} className="brightness-0 invert md:w-[170px]" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────── */}
      <section className="border-y border-border-subtle bg-surface/30 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-5 md:gap-10 md:px-12">
          <div className="text-center">
            <div className="font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-tight text-gold md:text-6xl lg:text-7xl">
              <CountUp value={100} suffix="+" />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">
              Franchise Professionals
            </div>
          </div>
          <div className="text-center">
            <div className="font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-tight text-gold md:text-6xl lg:text-7xl">
              <CountUp value={1600} duration={2500} />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">
              Years Combined Experience
            </div>
          </div>
          <div className="text-center">
            <div className="font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-tight text-gold md:text-6xl lg:text-7xl">
              <CountUp value={7000} suffix="+" duration={2500} />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">
              Franchised Units
            </div>
          </div>
          <div className="text-center">
            <div className="font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-tight text-gold md:text-6xl lg:text-7xl">
              <CountUp value={217} />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">
              Franchise Companies Served
            </div>
          </div>
          <div className="text-center">
            <div className="font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-tight text-gold md:text-6xl lg:text-7xl">
              <CountUp value={1} prefix="#" />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">
              Ranked Consulting Firm
            </div>
          </div>
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <ScrollReveal direction="right">
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-8 bg-gold/60" />
                <span className="text-[11px] uppercase tracking-[0.35em] text-gold">
                  About
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-light leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Unmatched Expertise.
                <br />
                <span className="italic text-gold/90">Unrivaled</span> Results.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={150} direction="left">
              <div className="flex flex-col justify-center space-y-6">
                <p className="text-base leading-relaxed text-muted md:text-lg">
                  Full Spectrum Franchise Consulting unites the franchise
                  industry&apos;s most respected names under one roof. Our
                  portfolio companies bring combined expertise in franchising and
                  strategic growth that is both unmatched in the industry and
                  invaluable to our clients.
                </p>
                <p className="text-base leading-relaxed text-muted md:text-lg">
                  From strategic planning and operations consulting to
                  award-winning digital marketing and proven franchise sales
                  execution&mdash;we provide every service a franchisor needs to
                  launch, scale, and dominate their market.
                </p>
                <hr className="hr-gold my-4" />
                <p className="text-sm italic text-muted">
                  &ldquo;Our consultants possess hundreds of years of combined
                  executive franchising experience across diverse
                  industries.&rdquo;
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* By the Numbers grid */}
          <ScrollReveal className="mt-16 md:mt-20" direction="scale">
            <div className="grid grid-cols-2 gap-px overflow-hidden border border-border-subtle bg-border-subtle md:grid-cols-4">
              {[
                { val: 25, suf: "+", label: "Avg. Years Experience Per Consultant" },
                { val: 98, suf: "", label: "Of the Top 200 Franchises Served" },
                { val: 1100, suf: "+", label: "Franchisees Placed by FranDevCo" },
                { val: 15, suf: "", label: "CFE Designations Earned" },
                { val: 28, suf: "", label: "Post-Graduate Degrees on Team" },
                { val: 91, suf: "", label: "Franchisor Companies Consulted" },
                { val: 600, suf: "+", label: "Franchisee Relationships Built" },
                { val: 0, suf: "", label: "Ranked Suppliers in Category", prefix: "Top" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-background p-6 text-center md:p-8"
                >
                  <div className="font-[family-name:var(--font-cormorant)] text-3xl font-light text-gold md:text-4xl">
                    {item.prefix ? (
                      item.prefix
                    ) : (
                      <CountUp value={item.val} suffix={item.suf} duration={1800} />
                    )}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Companies ─────────────────────────────────────── */}
      <section id="companies" className="py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <ScrollReveal className="mb-20 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="text-[11px] uppercase tracking-[0.35em] text-gold">
                Our Companies
              </span>
              <div className="h-px w-8 bg-gold/60" />
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
              Three Pillars of <span className="italic text-gold/90">Excellence</span>
            </h2>
          </ScrollReveal>

          <div className="space-y-6 md:space-y-8">
            <CompanyCard
              number="01"
              name="iFranchise Group"
              tagline="Strategy & Consulting"
              description="The nation's leading franchise consulting and development firm. With highly-customizable strategic planning, operations, sales and marketing, and implementation services, iFranchise Group empowers franchisors at every stage of growth."
              services={[
                "Strategic Franchise Planning",
                "Franchise Development & Implementation",
                "Franchise Management Training",
                "Best Practices Audits",
                "Sales Improvement Programs",
                "International Franchise Growth",
                "Private Equity Consulting",
                "Mystery Shop Services",
              ]}
              href="https://www.ifranchisegroup.com/"
              accent="#c8a96e"
              logo="/logos/ifranchise-group.svg"
              logoWidth={170}
              logoHeight={87}
            />

            <CompanyCard
              number="02"
              name="TopFire Media"
              tagline="Marketing & Lead Generation"
              description="An award-winning, full-service digital marketing company that leverages deep franchise industry knowledge to help franchisors maximize growth by attracting the highest-quality leads and building powerful brand presence."
              services={[
                "Public Relations",
                "Web Development & Design",
                "PPC Advertising",
                "Search Engine Optimization",
                "Franchise Lead Generation",
                "Marketing Operations Consulting",
                "Non-Traditional Campaign Strategy",
                "New Market Penetration",
              ]}
              href="https://topfiremedia.com/"
              accent="#8eb4c9"
              logo="/logos/topfire-media-white.png"
              logoWidth={180}
              logoHeight={54}
              logoInvert={false}
            />

            <CompanyCard
              number="03"
              name="FranDevCo"
              tagline="Development & Sales"
              description="The premier franchise development and sales organization with a proven track record of placing over 1,100 units with more than 600 franchisees. FranDevCo goes beyond sales to serve as your dedicated outsourced development partner."
              services={[
                "Outsourced Franchise Sales",
                "Consultative Development Process",
                "Residential & Commercial Services",
                "QSR & Fitness Verticals",
                "Health, Wellness & Beauty",
                "Automotive & Pet Services",
                "Youth Enrichment Brands",
                "Responsible Franchising",
              ]}
              href="https://www.frandev.co/"
              accent="#b8a0d2"
              logo="/logos/frandevco.svg"
              logoWidth={200}
              logoHeight={105}
            />
          </div>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────── */}
      <section className="border-y border-border-subtle bg-surface/20 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <ScrollReveal className="mb-20 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="text-[11px] uppercase tracking-[0.35em] text-gold">
                The Full Spectrum Advantage
              </span>
              <div className="h-px w-8 bg-gold/60" />
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
              One Ecosystem.{" "}
              <span className="italic text-gold/90">Every</span> Capability.
            </h2>
          </ScrollReveal>

          <div className="grid gap-px overflow-hidden border border-border-subtle bg-border-subtle md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Strategize",
                body: "iFranchise Group designs your franchise blueprint — from feasibility analysis and FDD development to operations manuals and training programs. Hundreds of years of combined C-level franchise experience, distilled into your growth roadmap.",
              },
              {
                step: "02",
                title: "Amplify",
                body: "TopFire Media builds your digital presence and lead generation engine. SEO, PPC, PR, and web — all optimized for franchise recruitment. One marketing partner replaces a dozen vendors, with results that compound.",
              },
              {
                step: "03",
                title: "Accelerate",
                body: "FranDevCo converts qualified leads into signed franchise agreements. Their consultative, relationship-driven process has placed 1,100+ units — not through pressure, but through responsible franchising that builds lasting systems.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 200}>
                <div className="group bg-background p-8 transition-colors duration-500 hover:bg-surface-light sm:p-10 md:p-14">
                  <div className="mb-6 font-[family-name:var(--font-cormorant)] text-5xl font-light text-gold/20 transition-colors duration-500 group-hover:text-gold/40">
                    {item.step}
                  </div>
                  <h3 className="mb-4 font-[family-name:var(--font-cormorant)] text-2xl font-medium tracking-tight md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recognition ───────────────────────────────────── */}
      <section id="recognition" className="py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <ScrollReveal className="mb-20 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="text-[11px] uppercase tracking-[0.35em] text-gold">
                Recognition
              </span>
              <div className="h-px w-8 bg-gold/60" />
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
              Industry-Recognized{" "}
              <span className="italic text-gold/90">Leadership</span>
            </h2>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                award: "Entrepreneur Magazine",
                detail:
                  "Voted #1 Franchise Consulting Firm in independent surveys of hundreds of franchisors — seven consecutive years.",
              },
              {
                award: "IFA Awards",
                detail:
                  "Winner of multiple International Franchise Association Awards for Outstanding Service from 2003 through 2026.",
              },
              {
                award: "Franchise Journal",
                detail:
                  "Named one of the Top Brands in franchising across multiple years by Franchise Journal's annual rankings.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.award} delay={i * 150} direction={i === 0 ? "right" : i === 2 ? "left" : "up"}>
                <div className="glow-hover h-full border border-border-subtle bg-surface/30 p-6 sm:p-8 md:p-10">
                  <DiamondIcon className="mb-6 h-6 w-6 text-gold/60" />
                  <h3 className="mb-3 font-[family-name:var(--font-cormorant)] text-2xl font-medium">
                    {item.award}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section
        id="contact"
        className="relative overflow-hidden py-20 md:py-36"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.04] blur-[150px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 md:px-12">
          <ScrollReveal className="mb-12 text-center md:mb-16">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-gold/60" />
              <DiamondIcon className="h-4 w-4 text-gold" />
              <div className="h-px w-12 bg-gold/60" />
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-light leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Ready to Transform
              <br />
              Your <span className="italic text-gold">Franchise</span> Growth?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:mt-8 sm:text-base md:text-lg">
              Whether you&apos;re launching a new franchise system or
              accelerating an established brand, our team delivers the strategy,
              marketing, and execution to achieve extraordinary results.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="scale" delay={200}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className="border-t border-border-subtle bg-surface/20 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="mb-4 flex items-center gap-3">
                <DiamondIcon className="h-5 w-5 text-gold" />
                <span className="text-sm font-medium uppercase tracking-[0.2em]">
                  Full Spectrum
                </span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Full Spectrum Franchise Consulting is a portfolio company of L2
                Capital, uniting the franchise industry&apos;s most trusted
                brands in consulting, marketing, and development.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold/80">
                Our Companies
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "iFranchise Group", href: "https://www.ifranchisegroup.com/" },
                  { name: "TopFire Media", href: "https://topfiremedia.com/" },
                  { name: "FranDevCo", href: "https://www.frandev.co/" },
                ].map((company) => (
                  <li key={company.name}>
                    <Link
                      href={company.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {company.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold/80">
                Resources
              </h4>
              <ul className="space-y-3">
                {["Franchise FAQs", "Press Releases", "Webinars & Events"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="https://www.ifranchisegroup.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted transition-colors hover:text-foreground"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="mt-16 border-t border-border-subtle pt-8">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <p className="text-xs text-muted">
                &copy; {new Date().getFullYear()} Full Spectrum Franchise
                Consulting. All rights reserved.
              </p>
              <div className="gold-line w-24" />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
