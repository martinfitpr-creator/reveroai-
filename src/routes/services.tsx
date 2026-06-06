import { createFileRoute, Link } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "@/components/motion-primitives";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Revero" },
      { name: "description", content: "Websites, landing pages, SEO, review funnels, maintenance, AI integrations and business automation." },
      { property: "og:title", content: "Services — Revero" },
      { property: "og:description", content: "Everything you need to grow online — designed, built and automated by Revero." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { t: "Business Websites", d: "Premium, fast, conversion-focused websites that turn visitors into customers.", p: "From R1000" },
  { t: "Landing Pages", d: "High-converting single-page experiences for campaigns and product launches.", p: "From R1000" },
  { t: "SEO Optimization", d: "Technical SEO, on-page and indexing so Google finds you first.", p: "From R699/mo" },
  { t: "Review Funnels", d: "Automated systems to capture more 5-star Google reviews on autopilot.", p: "From R699/mo" },
  { t: "Website Maintenance", d: "Updates, backups, monitoring and tweaks — handled monthly.", p: "From R699/mo" },
  { t: "Business Automation", d: "Custom workflows that remove repetitive work from your day.", p: "Quote" },
  { t: "AI Integrations", d: "Smart agents that qualify leads, reply to enquiries and book meetings.", p: "Quote" },
  { t: "Mobile App Development", d: "Custom iOS + Android applications scoped on a quote.", p: "Quote" },
];

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
            <h1 className="mt-5 font-display text-6xl leading-[1.02] sm:text-8xl">
              Everything you need <em className="italic text-muted-foreground">to grow.</em>
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground">
              A single team for the full stack of growth — design, code, SEO,
              reviews and automation. No agency theatre. Real results.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border hairline bg-card">
              <img
                src="https://source.unsplash.com/featured/?website,design"
                alt="Web Design Services"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden bg-border px-0 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.04}>
              <div className="flex h-full flex-col bg-background p-10 transition hover:bg-card">
                <div className="flex items-baseline justify-between">
                  <p className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.p}</p>
                </div>
                <p className="mt-10 font-display text-4xl">{s.t}</p>
                <p className="mt-3 max-w-md text-sm text-muted-foreground">{s.d}</p>
                <Link to="/contact" className="mt-10 inline-flex w-fit text-sm text-foreground/80 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 font-semibold">
                  Start a project →
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-28 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-5xl leading-[1.02] sm:text-6xl">
            Tell us what you're building.
          </h2>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            Start your project →
          </Link>
        </Reveal>
      </section>
    </>
  );
}
