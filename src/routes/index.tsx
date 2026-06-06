import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Counter, Eyebrow, Reveal } from "@/components/motion-primitives";
import { images } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revero — Websites & Automation for African Business Growth" },
      {
        name: "description",
        content:
          "Premium websites, SEO, review funnels and intelligent automation built for African businesses. 72-hour launch from R1000.",
      },
      { property: "og:title", content: "Revero — Websites & Automation Built For Growth" },
      {
        property: "og:description",
        content:
          "Revero defines what's worth building, builds it for you, then trains your people to make it stick.\n\nStop paying to experiment. Start paying for results.",
      },
      { property: "og:image", content: images.sandton },
      { name: "twitter:image", content: images.sandton },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <LogosMarquee />
      <Offer />
      <ClientReviews />
      <WhyWebsites />
      <ServicesGrid />
      <AIShiftSection />
      <SeoSection />
      <ReviewFunnels />
      <RoiCalculator />
      <Industries />
      <Automation />
      <WhatWeAutomate />
      <CaseStudies />
      <AppDev />
      <Trust />
      <FaqSection />
      <Comparison />
      <FinalCta />


    </>
  );
}

const PARTICLES = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${(i * 4) + Math.random() * 3}%`,
  size: Math.random() * 3 + 2,
  delay: Math.random() * 8,
  duration: Math.random() * 12 + 10,
}));

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* 1. Dark overlay at 40% opacity */}
      <div aria-hidden className="absolute inset-0 -z-30 bg-black/40 pointer-events-none" />

      {/* 2. Subtle dot-grid overlay at 4% opacity */}
      <div aria-hidden className="absolute inset-0 -z-25 bg-dots radial-fade opacity-[0.04] pointer-events-none" />

      {/* 3. Glowing pulsing emerald orb */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[10%] top-[10%] -z-20 h-[500px] w-[500px] rounded-full blur-[130px] opacity-40"
        style={{
          background: "radial-gradient(circle, oklch(0.6 0.22 150 / 0.45) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.15, 0.95, 1],
          opacity: [0.35, 0.55, 0.45, 0.35],
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 4. Glowing pulsing deep green orb */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[10%] bottom-[10%] -z-20 h-[550px] w-[550px] rounded-full blur-[140px] opacity-30"
        style={{
          background: "radial-gradient(circle, oklch(0.5 0.16 135 / 0.35) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 0.9, 1.12, 1],
          opacity: [0.3, 0.5, 0.4, 0.3],
          x: [0, -40, 30, 0],
          y: [0, 30, -20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 5. Drifting upward particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-emerald-500/20 -z-20"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            bottom: "-20px",
          }}
          animate={{
            y: ["0px", "-105vh"],
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border hairline bg-secondary/40 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.8)]" />
              </span>
              150+ WEBSITES LAUNCHED WITH REVERO · SERVING WORLDWIDE
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-8 text-balance font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl lg:text-[96px]">
              <span className="text-white font-normal">Your business,</span> <br />
              <em className="italic font-light text-zinc-400">found first.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
              Revero builds websites and automation systems that put your business in front of the right people — and keep it there.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://wa.me/27713315825"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              >
                Get In Touch
                <span className="transition-transform group-hover:translate-x-1"> →</span>
              </a>
            </div>
          </Reveal>


          <Reveal delay={0.4}>
            <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-border sm:grid-cols-4">
              {[
                { k: <Counter to={100} suffix="+" />, l: "Websites Built" },
                { k: "72h", l: "Delivery" },
                { k: "100%", l: "SA Owned" },
                { k: "Global", l: "Service" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="bg-background px-4 py-5 text-center"
                >
                  <p className="font-display text-3xl tracking-tight">{s.k}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Floating mockup */}
        <Reveal delay={0.5}>
          <div className="relative mx-auto mt-20 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border hairline bg-card shadow-glow">
              <div className="flex items-center gap-1.5 border-b hairline bg-secondary/40 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" />
                <span className="ml-4 text-[11px] tracking-wider text-muted-foreground">
                  yourbusiness.co.za
                </span>
              </div>
              <div
                className="relative aspect-[16/9] bg-cover bg-center"
                style={{ backgroundImage: `url(${images.sandton})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-8 bottom-8 grid grid-cols-3 gap-3">
                  {["Leads +312%", "Avg. session 4m 12s", "Google index 72h"].map(
                    (t, i) => (
                      <motion.div
                        key={t}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7 + i * 0.1 }}
                        className="rounded-xl border hairline glass px-3 py-2 text-xs text-foreground/90"
                      >
                        {t}
                      </motion.div>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -left-6 -top-6 hidden h-24 w-44 animate-float rounded-xl border hairline glass p-3 sm:block">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Conversion
              </p>
              <p className="mt-1 font-display text-2xl">
                <Counter to={47} suffix="%" /> ↑
              </p>
            </div>
            <div className="pointer-events-none absolute -bottom-6 -right-6 hidden h-24 w-44 animate-float rounded-xl border hairline glass p-3 sm:block" style={{ animationDelay: "1.2s" }}>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Google reviews
              </p>
              <p className="mt-1 font-display text-2xl">
                <Counter to={186} /> ★
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- LOGOS / MARQUEE ---------- */
function LogosMarquee() {
  const items = [
    "Legal", "Medical", "Construction", "Plumbing", "Electrical",
    "Real Estate", "Logistics", "Security", "Hospitality", "Retail",
    "Education", "Automotive",
  ];
  return (
    <section className="border-y hairline py-10">
      <p className="mb-6 text-center text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        Built for industries across South Africa
      </p>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...items, ...items].map((t, i) => (
            <span
              key={i}
              className="font-display text-2xl tracking-tight text-muted-foreground"
            >
              {t} <span className="mx-2 text-foreground/20">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- OFFER ---------- */
function Offer() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Launch Offer</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
              Launch online for less than a smartphone payment.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              A premium website designed, built, optimized for Google and
              delivered in 72 hours. Limited slots each week.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border hairline bg-card p-8 shadow-glow sm:p-12">
              <div className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-red-400 ring-1 ring-red-500/40">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                LIMITED TIME
              </div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Starter Website
              </p>
              <div className="mt-6 flex flex-col items-start gap-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-lg line-through decoration-2 text-muted-foreground">R3,500</span>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-display text-7xl font-bold tracking-tight text-white sm:text-8xl">
                    R1,000
                  </p>
                  <span className="inline-flex items-center rounded-full bg-red-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-red-500 ring-1 ring-red-500/30">
                    Limited Time
                  </span>
                </div>
              </div>
              <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
                {[
                  "1-page professional website",
                  "Mobile responsive",
                  "Contact form",
                  "Google Maps embed",
                  "Basic SEO setup",
                  "1 revision round",
                  "Delivered in 5 business days",
                  "Custom premium design",
                  "Technical SEO setup",
                  "Google indexing assistance",
                  "WhatsApp integration",
                  "30 days of free tweaks",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-foreground/90">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-foreground" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                >
                  Claim This Price →
                </Link>
                <a
                  href="https://wa.me/27713315825"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border hairline px-6 py-3 text-sm font-medium transition-all duration-300 hover:bg-secondary hover:scale-105"
                >
                  Ask On WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY WEBSITES ---------- */
function WhyWebsites() {
  const stats = [
    { n: "81%", t: "of customers research a business online before contacting them." },
    { n: "75%", t: "of users judge credibility based on website design alone." },
    { n: "3x", t: "more leads for businesses with a professional online presence." },
    { n: "24/7", t: "your website sells, books and qualifies — even while you sleep." },
  ];
  return (
    <section className="border-y hairline bg-surface/40 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Why websites matter</Eyebrow>
              <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
                The digital face of your business.
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                In 2026, your website isn't a brochure — it's your first
                salesperson, your trust signal, and your highest-leverage
                employee. A weak one quietly loses customers every day.
              </p>
              <div className="mt-8 relative aspect-[16/9] overflow-hidden rounded-2xl border hairline bg-card">
                <img
                  src="https://source.unsplash.com/featured/?growth,analytics"
                  alt="Growth analytics"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="grid gap-px overflow-hidden rounded-2xl border hairline bg-border sm:grid-cols-2">
                {stats.map((s) => (
                  <div key={s.n} className="bg-background p-8">
                    <p className="font-display text-5xl tracking-tight">{s.n}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{s.t}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES GRID ---------- */
function ServicesGrid() {
  const items = [
    {
      t: "Business Websites",
      d: "Premium, fast, conversion-focused websites that turn visitors into customers.",
    },
    {
      t: "Landing Pages",
      d: "High-converting single-page experiences for campaigns and product launches.",
    },
    { t: "SEO Optimization", d: "Technical SEO, on-page, and indexing so Google finds you first." },
    { t: "Review Funnels", d: "Automated systems to capture more 5-star Google reviews on autopilot." },
    { t: "Website Maintenance", d: "Updates, backups, monitoring and tweaks — handled monthly." },
    { t: "Business Automation", d: "Custom workflows that remove repetitive work from your day." },
    { t: "AI Integrations", d: "Smart agents that qualify leads, reply to enquiries and book meetings." },
    { t: "Mobile Apps", d: "Custom iOS + Android applications, scoped on a quote." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <Reveal>
        <div className="max-w-2xl">
          <Eyebrow>Services</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
            Everything you need to grow online.
          </h2>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-border sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.05}>
            <div className="group h-full bg-background p-8 transition hover:bg-card">
              <p className="text-xs text-muted-foreground">0{i + 1}</p>
              <p className="mt-6 font-display text-2xl">{s.t}</p>
              <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
              <span className="mt-8 inline-flex text-sm opacity-60 transition group-hover:opacity-100">
                Learn more →
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- SEO ---------- */
function SeoSection() {
  return (
    <section className="border-y hairline bg-surface/40 py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <Eyebrow>SEO Engine</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
              Built to rank from day one.
            </h2>
            <p className="mt-6 max-w-lg text-muted-foreground">
              Every Revero site ships with the SEO foundations Google rewards.
              More visibility means more customers. More customers means more
              revenue on autopilot.
            </p>
            <ul className="mt-8 grid max-w-md gap-3 text-sm">
              {[
                "Technical SEO + schema markup",
                "Lightning-fast Core Web Vitals",
                "Mobile-first responsive build",
                "Google Search Console indexing",
                "Local SEO for your service area",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="grid h-5 w-5 place-items-center rounded-full border hairline text-[10px]">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="relative">
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border hairline bg-card shadow-glow">
              <div className="border-b hairline px-6 py-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Live search rankings
                </p>
              </div>
              <div className="divide-y hairline">
                {[
                  { q: "plumber sandton", p: 1, before: 9 },
                  { q: "law firm johannesburg", p: 2, before: 14 },
                  { q: "electrician near me", p: 1, before: 6 },
                  { q: "security company gauteng", p: 3, before: 22 },
                ].map((r, i) => (
                  <div key={r.q} className="flex items-center justify-between px-6 py-4 text-sm">
                    <span className="text-muted-foreground">{r.q}</span>
                    <span className="flex items-center gap-3">
                      <span className="text-muted-foreground line-through">#{r.before}</span>
                      <span className="font-display text-2xl">#{r.p}</span>
                      <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="text-xs text-foreground/70"
                      >
                        ▲
                      </motion.span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- REVIEW FUNNELS ---------- */
function ReviewFunnels() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>Review Funnels</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
              Turn happy customers into <em className="italic text-muted-foreground">5-star reviews.</em>
            </h2>
            <p className="mt-6 max-w-lg text-muted-foreground">
              Reviews are the new currency of trust. Our funnel automatically
              routes happy customers to Google and quietly catches unhappy ones
              before they post.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <div className="grid grid-cols-3 gap-4">
            {[
              { s: "01", t: "Job done", d: "Customer receives an SMS or WhatsApp link." },
              { s: "02", t: "How was it?", d: "Smart funnel filters by satisfaction." },
              { s: "03", t: "5★ to Google", d: "Negative feedback routed to your inbox." },
            ].map((c, i) => (
              <Reveal key={c.s} delay={i * 0.1}>
                <div className="h-full rounded-2xl border hairline bg-card p-5">
                  <p className="font-display text-3xl text-muted-foreground">{c.s}</p>
                  <p className="mt-6 text-sm font-semibold">{c.t}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-6 rounded-2xl border hairline bg-card p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Average lift
                </p>
                <p className="font-display text-3xl">
                  <Counter to={312} suffix="%" />
                </p>
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "84%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                  className="h-full bg-foreground"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- ROI CALCULATOR ---------- */
function RoiCalculator() {
  const [visitors, setVisitors] = useState(800);
  const [ticket, setTicket] = useState(1500);
  const lostLeads = Math.round(visitors * 0.03);
  const lostRev = lostLeads * ticket;
  return (
    <section className="border-y hairline bg-surface/40 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Revenue Loss Calculator</Eyebrow>
              <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
                How much are you losing without a website?
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                A rough estimate based on industry averages. Most South African
                SMEs lose more than they realize every single month.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border hairline bg-card p-8 shadow-glow">
                <Field label="Estimated monthly searches for your business" value={visitors} min={50} max={5000} step={50} onChange={setVisitors} suffix=" people" />
                <Field label="Average value of a customer (Rand)" value={ticket} min={200} max={20000} step={100} onChange={setTicket} prefix="R " />
                <div className="mt-8 grid gap-px overflow-hidden rounded-xl border hairline bg-border sm:grid-cols-2">
                  <Stat label="Missed leads / mo" value={lostLeads.toLocaleString()} />
                  <Stat label="Revenue lost / mo" value={`R ${lostRev.toLocaleString()}`} highlight />
                </div>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                >
                  Stop the leak — Get my website →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, value, min, max, step, onChange, prefix = "", suffix = "",
}: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; prefix?: string; suffix?: string;
}) {
  return (
    <div className="mt-6 first:mt-0">
      <div className="flex items-baseline justify-between">
        <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
        <span className="font-display text-2xl">{prefix}{value.toLocaleString()}{suffix}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-foreground"
      />
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`p-6 ${highlight ? "bg-foreground text-background" : "bg-background"}`}>
      <p className="text-[11px] uppercase tracking-[0.18em] opacity-70">{label}</p>
      <p className="mt-2 font-display text-4xl">{value}</p>
    </div>
  );
}

/* ---------- INDUSTRIES ---------- */
function Industries() {
  const inds = [
    "Medical", "Legal", "Construction", "Plumbers", "Electricians",
    "Real Estate", "Logistics", "Security", "Restaurants", "Salons",
    "Auto Repair", "Education",
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <Reveal>
        <div className="max-w-2xl">
          <Eyebrow>Industries We Serve</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
            Built for the businesses that build South Africa.
          </h2>
        </div>
      </Reveal>
      <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-border sm:grid-cols-3 lg:grid-cols-6">
        {inds.map((i, idx) => (
          <Reveal key={i} delay={idx * 0.03}>
            <div className="bg-background p-6 transition hover:bg-card h-full">
              <p className="font-display text-xl">{i}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Online ready
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- AUTOMATION ---------- */
function Automation() {
  return (
    <section className="relative overflow-hidden border-y hairline bg-surface/40 py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-dots opacity-50 radial-fade"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>n8n Workflows & Automation</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance font-display text-5xl leading-[1.02] sm:text-7xl">
              The future of business automation is here.
            </h2>
            <p className="mt-6 max-w-xl text-balance text-muted-foreground">
              Revero Automation designs, builds, and deploys intelligent workflow systems that eliminate manual overhead, lower human error, and save hundreds of hours weekly.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Lead Automation",
            "CRM Automation",
            "WhatsApp Automation",
            "Email Automation",
            "Customer Support",
            "Internal Workflows",
            "AI Agent Systems",
            "Data Pipelines",
          ].map((t, i) => (
            <Reveal key={t} delay={i * 0.04}>
              <div className="group relative h-full overflow-hidden bg-background p-8 transition hover:bg-card">
                <p className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-8 font-display text-2xl">{t}</p>
                <p className="mt-2 text-sm text-muted-foreground">Ready to implement</p>
                <span className="absolute right-6 top-6 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
                  Active
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHAT WE AUTOMATE (FlowForge-style) ---------- */
function WhatWeAutomate() {
  const items = [
    { t: "Supply Chain Logic", d: "Autonomous routing, predictive inventory balancing and dispatch synchronization." },
    { t: "Data ETL Pipelines", d: "Self-healing extraction, schema normalization and multi-source processing." },
    { t: "Factory Hardware", d: "Direct PLC integrations, robotic optimization and real-time sensor streams." },
    { t: "AI Workflows", d: "Intelligent agents that perform repetitive tasks automatically." },
    { t: "CRM Automation", d: "Lead management, follow-up systems and pipeline automation." },
    { t: "Business Operations", d: "Workflows that reduce manual work and improve efficiency." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow>What we automate</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[1.02]">
              Systems that run themselves.
            </h2>
            <p className="mt-6 text-muted-foreground">
              From the warehouse floor to the inbox, we wire your business to
              move without you.
            </p>
          </Reveal>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border hairline bg-border sm:grid-cols-2 lg:col-span-8">
          {items.map((it, idx) => (
            <Reveal key={it.t} delay={idx * 0.05} className="h-full">
              <div className="bg-background p-7 h-full">
                <p className="font-display text-xl">{it.t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- COMPARISON ---------- */
function Comparison() {
  const rows = [
    ["Found on Google", false, true],
    ["Builds instant trust", false, true],
    ["Captures leads 24/7", false, true],
    ["Showcases your work", false, true],
    ["Automates reviews", false, true],
    ["Competes with bigger brands", false, true],
  ];
  return (
    <section className="border-y hairline bg-surface/40 py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <Eyebrow>The honest comparison</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
              Revero vs No Website.
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-2xl border hairline bg-card">
            <div className="grid grid-cols-3 border-b hairline bg-secondary/40 text-sm">
              <div className="p-5 text-muted-foreground">Capability</div>
              <div className="p-5 text-center text-muted-foreground">No Website</div>
              <div className="p-5 text-center font-semibold">Revero</div>
            </div>
            {rows.map(([label, a, b], i) => (
              <div key={i} className="grid grid-cols-3 border-b hairline text-sm last:border-0">
                <div className="p-5">{label as string}</div>
                <div className="p-5 text-center text-muted-foreground">
                  {a ? "✓" : "—"}
                </div>
                <div className="p-5 text-center">
                  {b ? <span className="font-display text-xl">✓</span> : "—"}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- CASE STUDIES ---------- */
function CaseStudies() {
  const cases = [
    { img: "https://source.unsplash.com/featured/?growth,analytics&id=1", t: "Local logistics co.", m: "+312% lead volume", d: "From paper trail to fully automated booking flow with WhatsApp integration." },
    { img: "https://source.unsplash.com/featured/?growth,analytics&id=2", t: "Boutique law firm", m: "39 leads in 2 weeks", d: "Technical SEO + content engine moved 6 priority keywords into the top 3 results." },
    { img: "https://source.unsplash.com/featured/?growth,analytics&id=3", t: "Safari operator", m: "+47% bookings", d: "Premium redesign + review funnel doubled conversion on mobile devices." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <div className="flex items-end justify-between">
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow>Case Studies</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
              Real businesses. Real lift.
            </h2>
          </Reveal>
        </div>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {cases.map((c, i) => (
          <Reveal key={c.t} delay={i * 0.08}>
            <article className="group overflow-hidden rounded-2xl border hairline bg-card transition hover:shadow-glow">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-950">
                <div className="absolute left-4 top-4 rounded-full border hairline glass px-3 py-1 text-[11px] tracking-wider">
                  {c.m}
                </div>
              </div>
              <div className="p-6">
                <p className="font-display text-2xl">{c.t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- APP DEV ---------- */
function AppDev() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6">
      <Reveal>
        <div className="overflow-hidden rounded-3xl border hairline bg-card p-10 sm:p-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>App Development</Eyebrow>
              <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
                Need something bigger?
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                We design and build custom iOS, Android and cross-platform
                applications tailored to your operation. Request a quote and
                we'll scope it together.
              </p>
              <a
                href="https://wa.me/27713315825?text=Hi%20Revero%2C%20I%27d%20like%20a%20custom%20app%20quote."
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              >
                Request a custom quote →
              </a>
            </div>
            <div className="relative">
              <div className="mx-auto h-80 w-44 rounded-[2rem] border-[6px] hairline bg-background p-2 shadow-glow">
                <div
                  className="h-full w-full rounded-[1.4rem] bg-cover bg-center"
                  style={{ backgroundImage: `url(${images.joburg})` }}
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- TRUST ---------- */
function Trust() {
  return (
    <section className="border-y hairline bg-surface/40 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Trusted Nationwide</Eyebrow>
              <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
                A team that builds like it's their own business.
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                Sandton-based. Globally minded. Built by South Africans who
                understand the realities — and opportunities — of doing business
                here.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-border">
                {[
                  { n: <Counter to={100} suffix="+" />, l: "Sites built" },
                  { n: "72h", l: "Launch" },
                  { n: "9", l: "Provinces served" },
                  { n: "5★", l: "Avg. rating" },
                ].map((s, i) => (
                  <div key={i} className="bg-background p-5">
                    <p className="font-display text-3xl">{s.n}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-3">
                <img src="https://source.unsplash.com/featured/?business,handshake&id=1" alt="Local entrepreneurs" className="aspect-[4/5] w-full rounded-2xl object-cover grayscale transition duration-500 hover:grayscale-0 hover:scale-[1.02]" />
                <div className="grid gap-3">
                  <img src="https://source.unsplash.com/featured/?business,handshake&id=2" alt="Founder at work" className="aspect-[4/5] w-full rounded-2xl object-cover grayscale transition duration-500 hover:grayscale-0 hover:scale-[1.02]" />
                  <img src="https://source.unsplash.com/featured/?business,handshake&id=3" alt="Johannesburg skyline" className="aspect-[4/3] w-full rounded-2xl object-cover grayscale transition duration-500 hover:grayscale-0 hover:scale-[1.02]" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <figure className="mt-6 rounded-2xl border hairline bg-card p-6">
                <blockquote className="font-display text-2xl leading-snug">
                  "Revero rebuilt our website in 48 hours. We've never looked
                  more professional and the calls haven't stopped."
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  Thandi M. · Operations Director, Sandton
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FaqSection() {
  const faqs = [
    { q: "How long does delivery actually take?", a: "Most starter websites are live within 72 hours of brief approval. Larger builds get a custom timeline at kickoff." },
    { q: "Do you offer payment plans?", a: "Yes — we offer split-payment options for larger builds and automation engagements. Ask on WhatsApp." },
    { q: "Will my site rank on Google?", a: "Every site ships with technical SEO and Google indexing assistance. Ranking depends on competition; we'll be honest about timelines for your industry." },
    { q: "Do you work outside South Africa?", a: "Yes. Although we're Sandton-based, we deliver globally — async, in English, on your timezone." },
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-28 sm:px-6">
      <Reveal>
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl">
            Honest answers.
          </h2>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-12 divide-y hairline overflow-hidden rounded-2xl border hairline bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg">
                <span>{f.q}</span>
                <span className="text-2xl font-thin text-muted-foreground transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid radial-fade opacity-50"
      />
      <div className="mx-auto max-w-5xl px-4 py-32 text-center sm:px-6">
        <Reveal>
          <Eyebrow>73-HOUR LAUNCH GUARANTEE</Eyebrow>
          <h2 className="mt-6 text-balance font-display text-6xl leading-[1] sm:text-8xl">
            Your business deserves <em className="italic text-muted-foreground">better.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-balance text-muted-foreground">
              Get the website, the SEO and the automation in one premium package — from R2000. Limited build slots every week.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              Get In Touch →
            </Link>
            <a
              href="https://wa.me/27713315825"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border hairline px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:bg-secondary hover:scale-105"
            >
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const REVIEWS = [
  { name: "Thabo Mokoena", role: "Owner", company: "Mokoena Auto Repairs", location: "Johannesburg, SA", quote: "Revero rebuilt our site in 3 days. Bookings doubled within the first month — we had to hire another mechanic." },
  { name: "Lerato Dlamini", role: "Founder", company: "Bloom & Bean Café", location: "Cape Town, SA", quote: "The SEO work alone paid for the whole project. We rank #1 for coffee shops in our suburb now." },
  { name: "Sipho Nkosi", role: "Director", company: "Nkosi Legal Partners", location: "Sandton, SA", quote: "Premium feel, fast load times, and the WhatsApp automation handles our intake brilliantly. Worth every rand." },
  { name: "Ayanda Khumalo", role: "Co-founder", company: "Ubuntu Logistics", location: "Durban, SA", quote: "Their automation cut our quoting time from 2 hours to 4 minutes. Game changer for a logistics business." },
  { name: "Naledi van Wyk", role: "Marketing Lead", company: "Karoo Wellness Spa", location: "Pretoria, SA", quote: "Beautiful site that finally matches the calibre of our spa. Bookings up 70% in the second month." },
  { name: "Marcus Whitfield", role: "Owner", company: "Whitfield HVAC Services", location: "Dallas, TX", quote: "Found Revero on a call with a friend in Joburg. Best decision — they built faster than anyone in Texas quoted." },
  { name: "Jessica Romero", role: "Founder", company: "Romero Dental Studio", location: "Dallas, TX", quote: "The review funnel they set up pulled in 41 Google reviews in 8 weeks. Patients trust us before they even walk in." },
  { name: "Themba Mhlongo", role: "Owner", company: "Mhlongo Construction", location: "Sandton, SA", quote: "Sharp work, no nonsense. Site, SEO, and automation — all delivered ahead of schedule." },
  { name: "Zinhle Mabaso", role: "Founder", company: "Mabaso Hair Studio", location: "Soweto, SA", quote: "My salon looks world class online now. New clients message us on WhatsApp every single day." },
  { name: "Bongani Zulu", role: "CEO", company: "Zulu Property Group", location: "Umhlanga, SA", quote: "Lead capture and follow-up is fully automated. Our agents focus on closing, not chasing." },
  { name: "Kefiloe Mahlangu", role: "Owner", company: "Mahlangu Bakery", location: "Polokwane, SA", quote: "Custom orders come straight to WhatsApp now. The team is faster and the website is gorgeous." },
  { name: "Refilwe Sithole", role: "Director", company: "Sithole Accounting", location: "Centurion, SA", quote: "We feel like a national firm now. Clients comment on the professionalism of the site weekly." },
  { name: "Tumi Radebe", role: "Founder", company: "Radebe Driving School", location: "Bloemfontein, SA", quote: "Bookings went from phone-only chaos to a clean online system. I sleep better at night." },
  { name: "Mpho Sibanyoni", role: "Owner", company: "Sibanyoni Plumbing", location: "East Rand, SA", quote: "Got 3 jobs in the first week the site went live. SEO setup is no joke." },
  { name: "Karabo Mthembu", role: "Founder", company: "Mthembu Events Co.", location: "Sandton, SA", quote: "Our portfolio finally looks as premium as the events we throw. Corporate enquiries tripled." },
  { name: "Palesa Moloi", role: "Founder", company: "Moloi Skincare", location: "Johannesburg, SA", quote: "The e-commerce flow is silky. Customers actually finish checkout now." },
  { name: "Sizwe Ndlovu", role: "Owner", company: "Ndlovu Fitness Hub", location: "Midrand, SA", quote: "Membership signups doubled. Automated reminders cut no-shows by half." },
  { name: "Nomvula Pretorius", role: "Director", company: "Pretorius Veterinary", location: "Stellenbosch, SA", quote: "Appointment booking is finally simple. Our front desk has hours back every week." },
  { name: "Jacob Ellington", role: "Owner", company: "Ellington Custom Cabinetry", location: "Dallas, TX", quote: "Revero's site outperforms any local agency I quoted with. Quotes are flying in." },
  { name: "Mandla Tshabalala", role: "Founder", company: "Tshabalala Travel & Safaris", location: "Nelspruit, SA", quote: "International bookings started within 2 weeks of launch. The SEO targeting is spot on." },
  { name: "Lindiwe Mbeki", role: "Owner", company: "Mbeki Interior Design", location: "Sandton, SA", quote: "My portfolio finally reflects the work. High-end clients reach out without me chasing." },
  { name: "Boitumelo Maphosa", role: "Founder", company: "Maphosa Coffee Roasters", location: "Cape Town, SA", quote: "Subscriptions launched smoothly. Recurring revenue from day one." },
  { name: "Sarah Whitmore", role: "Co-founder", company: "Whitmore Boutique Realty", location: "Dallas, TX", quote: "Stunning listings page, lightning fast. Our buyers comment on it at every showing." },
  { name: "Vusi Mahlangu", role: "Owner", company: "Mahlangu Auto Body", location: "Kempton Park, SA", quote: "Insurance referrals doubled once the site went live. Looks like a national chain." },
  { name: "Anele Khoza", role: "Founder", company: "Khoza Photography Studio", location: "Rosebank, SA", quote: "The galleries load instantly and look cinematic. Booking enquiries are up 5x." },
  { name: "Tyler Brennan", role: "Owner", company: "Brennan Roofing Co.", location: "Dallas, TX", quote: "Best money I've spent on marketing. Site, SEO, automation — all dialed in. Calls every day." },
];

function ClientReviews() {
  const row1 = REVIEWS.slice(0, 13);
  const row2 = REVIEWS.slice(13);
  return (
    <section className="relative border-t hairline py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <Eyebrow>Client reviews</Eyebrow>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl tracking-tight text-gradient">
              Trusted across the globe
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
              We partner with forward-thinking SMEs, law firms, logistics companies, and service providers across South Africa to build high-converting websites and automate back-office operations.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-14 space-y-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
        />

        <ReviewRow reviews={row1} duration={70} />
        <ReviewRow reviews={row2} duration={85} reverse />
      </div>
    </section>
  );
}

function ReviewRow({
  reviews,
  duration,
  reverse = false,
}: {
  reviews: typeof REVIEWS;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max gap-5"
        style={{
          animation: `marquee ${duration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[...reviews, ...reviews].map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <figure className="w-[340px] shrink-0 rounded-2xl border hairline bg-surface/60 p-6 backdrop-blur-sm">
      <div className="flex items-center gap-1 text-foreground">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current">
            <path d="M10 1.5l2.6 5.3 5.9.86-4.25 4.14 1 5.85L10 14.9l-5.25 2.76 1-5.85L1.5 7.66l5.9-.86L10 1.5z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
        "{review.quote}"
      </blockquote>
      <figcaption className="mt-5 border-t hairline pt-4">
        <p className="text-sm font-semibold">{review.name}</p>
        <p className="text-xs text-muted-foreground">
          {review.role} · {review.company}
        </p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {review.location}
        </p>
      </figcaption>
    </figure>
  );
}

/* ---------- AI SHIFT SECTION ---------- */
function AIShiftSection() {
  const blocks = [
    {
      icon: "⚙️",
      t: "n8n workflow automation",
      d: "n8n connects your tools — CRM, email, WhatsApp, invoicing, and more — into automated workflows that run without anyone touching them. A lead fills in a form and automatically gets a WhatsApp reply, a task created in your CRM, and a follow-up email scheduled. No staff required.",
    },
    {
      icon: "🤖",
      t: "AI agents that work 24/7",
      d: "AI agents handle customer queries, qualify leads, book appointments, and escalate only what needs a human. They do not take lunch breaks, sick days, or holidays. For a small business, that is the equivalent of hiring a full-time admin at a fraction of the cost.",
    },
    {
      icon: "📊",
      t: "Automated reporting and follow-ups",
      d: "Stop chasing clients for payments or feedback manually. Automated systems send reminders, follow-ups, and reports on a schedule. Your team focuses on the work that actually requires them — everything else runs in the background.",
    },
    {
      icon: "🇿🇦",
      t: "Built for South African businesses",
      d: "These systems work with the tools SA businesses already use — WhatsApp Business, Google Sheets, Gmail, and local payment gateways. No expensive enterprise software. Just lean, practical automation that saves time and cuts operational cost.",
    },
  ];
  return (
    <section className="relative w-full bg-black py-28 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.4 0.15 145 / 0.4), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">
            How AI is changing the way businesses operate
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] sm:text-6xl">
            Your competitors are already automating.{" "}
            <em className="italic text-white/60">Are you?</em>
          </h2>
          <p className="mt-6 max-w-2xl text-white/70">
            Most small businesses still run on WhatsApp messages, manual spreadsheets, and staff doing repetitive work that software can handle in seconds. That gap is closing fast — and the businesses that automate now will be the ones still standing in five years.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.t} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition hover:bg-white/[0.06]">
                <div className="text-3xl">{b.icon}</div>
                <p className="mt-5 font-display text-2xl">{b.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:opacity-90"
          >
            Get your business automated
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}


