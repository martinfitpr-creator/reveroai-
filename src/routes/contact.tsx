import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "@/components/motion-primitives";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Revero" },
      { name: "description", content: "Get a premium website or automation. WhatsApp 071 331 5825 — Sandton, Johannesburg." },
      { property: "og:title", content: "Contact Revero" },
      { property: "og:description", content: "Get a premium website or automation. WhatsApp 071 331 5825." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-5 font-display leading-[1.02] text-5xl sm:text-7xl font-normal">
              From brand to Icon.
            </h1>
            <p className="mt-6 max-w-md text-muted-foreground">
              If you’re ready to lead your market, let’s talk. Fill in the form or reach out directly — we respond within 24 hours.
            </p>
            <div className="mt-8 relative aspect-[16/9] overflow-hidden rounded-2xl border hairline bg-card">
              <img
                src="https://source.unsplash.com/featured/?business,handshake"
                alt="Business handshake"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 space-y-6 text-sm">
              <Detail label="WhatsApp" value="071 331 5825" href="https://wa.me/27713315825" />
              <Detail label="Phone" value="071 331 5825" href="tel:+27713315825" />
              <Detail label="Location" value="Sandton, Johannesburg · Worldwide service" />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.15}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-3xl border hairline bg-card p-8 sm:p-10"
            >
              {sent ? (
                <div className="py-12 text-center">
                  <p className="font-display text-4xl">Thanks — we're on it.</p>
                  <p className="mt-3 text-muted-foreground">For an instant reply, message us on WhatsApp.</p>
                  <a
                    href="https://wa.me/27713315825"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                  >
                    Open WhatsApp →
                  </a>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Your name" name="name" required />
                    <Input label="Business name" name="biz" />
                    <Input label="Email" type="email" name="email" required />
                    <Input label="Phone (optional)" name="phone" />
                  </div>
                  <div className="mt-4">
                    <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">What do you need?</label>
                    <select className="mt-2 w-full rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:border-foreground/40">
                      <option>Website</option>
                      <option>Landing page</option>
                      <option>SEO</option>
                      <option>Review funnel</option>
                      <option>Automation</option>
                      <option>Mobile app</option>
                    </select>
                  </div>
                  <div className="mt-4">
                    <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Tell us more</label>
                    <textarea rows={5} className="mt-2 w-full resize-none rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:border-foreground/40" />
                  </div>
                  <button type="submit" className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                    Send enquiry →
                  </button>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Detail({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <>
      <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-2xl">{value}</p>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block rounded-xl border hairline p-5 transition hover:bg-secondary">
      {inner}
    </a>
  ) : (
    <div className="rounded-xl border hairline p-5">{inner}</div>
  );
}

function Input({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:border-foreground/40"
      />
    </div>
  );
}
