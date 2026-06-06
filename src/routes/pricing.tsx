import { createFileRoute, Link } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "@/components/motion-primitives";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Revero" },
      { name: "description", content: "Premium websites from R1000. Transparent pricing with no agency theatre." },
      { property: "og:title", content: "Pricing — Revero" },
      { property: "og:description", content: "Transparent pricing for websites, SEO and automation." },
    ],
  }),
  component: PricingPage,
});

const tiers = [
  {
    name: "Starter",
    price: "R1,000",
    was: ["R3,500"],
    tag: "Limited Time",
    limited: true,
    desc: "Get online fast with a premium, conversion-ready site.",
    features: [
      "1-page professional website",
      "Mobile responsive",
      "Contact form",
      "Google Maps embed",
      "Basic SEO setup",
      "1 revision round",
      "Delivered in 5 business days",
      "Custom premium design",
      "WhatsApp integration",
      "Free SSL & secure hosting setup",
      "30 days of free tweaks post-launch",
    ],
    cta: "Claim this price",
  },
  {
    name: "Growth",
    price: "R5,000",
    tag: "Most popular",
    highlight: true,
    desc: "For businesses serious about ranking, converting and automating.",
    features: [
      "Everything in Starter",
      "Up to 30 pages",
      "Advanced SEO + schema markup",
      "Blog / CMS setup",
      "Review funnel system",
      "Lead capture + email automation",
      "AI chatbot widget",
      "Payment gateway integration",
      "Custom illustrations & animations",
      "Performance tuned (90+ Lighthouse)",
      "Google Analytics + Search Console",
      "60 days of priority tweaks",
    ],
    cta: "Start growing",
  },
  {
    name: "Scale",
    price: "Quote",
    tag: "Custom",
    desc: "For larger, complex builds — multi-site platforms, custom software, automation suites and mobile apps.",
    features: [
      "Unlimited pages & multi-language sites",
      "Custom web app & dashboard development",
      "n8n + AI agent automation suites",
      "Custom API & third-party integrations",
      "CRM, ERP & internal tooling builds",
      "iOS + Android mobile app development",
      "E-commerce at scale (multi-vendor, subscriptions)",
      "Custom AI chatbots trained on your data",
      "Database design & migrations",
      "Dedicated project & success manager",
      "Discovery, UX research & technical scoping",
      "Quarterly strategy & growth reviews",
      "Priority SLA-backed support",
      "Ongoing optimization & feature releases",
    ],
    cta: "Book a call",
  },
];

function PricingPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-3xl text-balance font-display text-6xl leading-[1.02] sm:text-8xl">
            Premium work. <em className="italic text-muted-foreground">Honest price.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
            No retainers you don't need. No vague packages. Choose a tier or
            message us — we'll scope something that fits.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div
                className={`relative flex flex-col rounded-3xl border hairline p-8 transition h-full ${
                  t.highlight
                    ? "bg-foreground text-background shadow-glow"
                    : "bg-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl">{t.name}</p>
                  {t.limited ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-red-500 ring-1 ring-red-500/40">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                      {t.tag}
                    </span>
                  ) : (
                    <span
                      className={`rounded-full border hairline px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] ${
                        t.highlight
                          ? "border-background/20 text-background/70"
                          : "text-muted-foreground"
                      }`}
                    >
                      {t.tag}
                    </span>
                  )}
                </div>
                <div className="mt-8 flex flex-col items-start gap-y-2">
                  {t.was && (
                    <div className={`flex items-center gap-2 text-sm ${t.highlight ? "text-background/50" : "text-muted-foreground"}`}>
                      {(Array.isArray(t.was) ? t.was : [t.was]).map((w) => (
                        <span key={w} className="line-through decoration-2">{w}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <p className={`font-display tracking-tight text-white ${t.limited ? "text-7xl font-bold" : "text-6xl"}`}>{t.price}</p>
                    {t.limited && (
                      <span className="inline-flex items-center rounded-full bg-red-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-red-500 ring-1 ring-red-500/30">
                        Limited Time
                      </span>
                    )}
                  </div>
                </div>
                <p className={`mt-4 text-sm ${t.highlight ? "text-background/70" : "text-muted-foreground"}`}>
                  {t.desc}
                </p>
                <ul className="mt-8 flex-1 space-y-2.5 text-sm">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className={`mt-1.5 h-1 w-1 rounded-full ${t.highlight ? "bg-background" : "bg-foreground"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-10 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                    t.highlight
                      ? "bg-background text-foreground hover:opacity-90"
                      : "bg-primary text-primary-foreground hover:bg-emerald-500 hover:text-black hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                  }`}
                >
                  {t.cta} →
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-32 sm:px-6">
        <Reveal>
          <div className="text-center">
            <Eyebrow>The real cost comparison</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-[1.05] sm:text-5xl">
              Revero <em className="italic text-muted-foreground">vs</em> No Website
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
              Most businesses without a proper online presence lose more in missed leads each month than a full Revero build costs once.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-3xl border hairline bg-card">
            <div className="grid grid-cols-3 border-b hairline bg-secondary/40 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <div className="px-6 py-4">Capability</div>
              <div className="px-6 py-4 text-center">With Revero</div>
              <div className="px-6 py-4 text-center">No Website</div>
            </div>
            {[
              ["Found on Google", "Yes — SEO optimized", "Invisible"],
              ["Open 24/7", "Always selling", "Only when you reply"],
              ["Credibility", "Premium, modern design", "Looks unprofessional"],
              ["Lead capture", "Forms + WhatsApp + CRM", "Word of mouth only"],
              ["Automation", "n8n + AI agents", "Manual everything"],
              ["Customer reviews", "Funnel to 5-star Google", "Random / negative"],
              ["Cost of staff time", "Cut by 30–60%", "High & growing"],
              ["Future-proof", "Scales with you", "Falls behind"],
            ].map(([cap, yes, no], i) => (
              <div
                key={cap}
                className={`grid grid-cols-3 text-sm ${i !== 0 ? "border-t hairline" : ""}`}
              >
                <div className="px-6 py-4 font-medium">{cap}</div>
                <div className="flex items-center justify-center gap-2 px-6 py-4 text-foreground">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-[11px] text-emerald-500 ring-1 ring-emerald-500/40">✓</span>
                  <span className="text-center">{yes}</span>
                </div>
                <div className="flex items-center justify-center gap-2 px-6 py-4 text-muted-foreground">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-red-500/10 text-[11px] text-red-500 ring-1 ring-red-500/30">✕</span>
                  <span className="text-center">{no}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <Reveal>
            <Link
              to="/contact"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              Start with Starter — R1,000 →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
