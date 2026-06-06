import { createFileRoute, Link } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "@/components/motion-primitives";

export const Route = createFileRoute("/automation")({
  head: () => ({
    meta: [
      { title: "Automation — Revero" },
      { name: "description", content: "n8n automation, AI agents and intelligent workflows for African business." },
      { property: "og:title", content: "Revero Automation" },
      { property: "og:description", content: "The future of business automation is here." },
    ],
  }),
  component: AutomationPage,
});

const cats = [
  { t: "Lead Automation", d: "Capture, enrich, route and follow up with every inbound lead automatically." },
  { t: "CRM Automation", d: "Pipeline updates, deal stages, reminders and reporting — without the manual work." },
  { t: "WhatsApp Automation", d: "Automated WhatsApp replies, booking flows and customer journeys at scale." },
  { t: "Email Automation", d: "Personalized email sequences that nurture and convert on autopilot." },
  { t: "Customer Support", d: "AI-first support that answers FAQs and escalates intelligently to humans." },
  { t: "Internal Workflows", d: "Approvals, onboarding, finance ops — wired to run themselves." },
  { t: "AI Agent Systems", d: "Specialized agents that perform repetitive cognitive work for your team." },
  { t: "Data Pipelines", d: "ETL, cleansing and reporting across your tools, on a schedule." },
];

function AutomationPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-dots radial-fade opacity-50" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 text-left">
              <Reveal>
                <Eyebrow>Active Workflows</Eyebrow>
                <h1 className="mt-6 font-display text-5xl leading-[1.02] sm:text-7xl lg:text-[80px]">
                  The future of business <em className="italic text-muted-foreground">automation is here.</em>
                </h1>
                <p className="mt-8 max-w-xl text-lg text-muted-foreground">
                  Revero Automation designs, builds, and maintains custom workflows using n8n and intelligent AI agents. We connect your CRM, emails, spreadsheets, and WhatsApp so your business runs smoothly on autopilot.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                  >
                    Get Started →
                  </Link>
                  <a
                    href="https://wa.me/27713315825"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border hairline px-6 py-3 text-sm font-medium transition-all duration-300 hover:bg-secondary hover:scale-105"
                  >
                    Talk to us
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border hairline bg-card">
                  <img
                    src="https://source.unsplash.com/featured/?technology,automation"
                    alt="Automation Systems"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y hairline bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden bg-border sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.04}>
              <div className="relative h-full bg-background p-8 transition hover:bg-card">
                <p className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-8 font-display text-2xl">{c.t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
                <span className="absolute right-5 top-5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">Active</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-5xl leading-[1.02] sm:text-6xl">
            Streamline your operations today.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            We build custom n8n flows tailored directly to your CRM, WhatsApp, and database setup.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            Book a strategy session →
          </Link>
        </Reveal>
      </section>
    </>
  );
}
