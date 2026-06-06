import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "@/components/motion-primitives";
import { images } from "@/lib/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Revero" },
      { name: "description", content: "Revero is a Sandton-based studio building premium websites and automation for African businesses." },
      { property: "og:title", content: "About Revero" },
      { property: "og:description", content: "A Sandton studio building the digital backbone of African business." },
      { property: "og:image", content: images.joburg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-display text-6xl leading-[1.02] sm:text-8xl">
            Built in Sandton. <em className="italic text-muted-foreground">For the continent.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            Revero exists to help African businesses compete online with modern
            technology. We build premium websites and intelligent automations
            that generate leads, build trust, and free founders from the work
            that doesn't grow them.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-3 px-4 pb-24 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <img src="https://source.unsplash.com/featured/?team,office&id=1" alt="Revero Team working" className="aspect-[16/10] w-full rounded-2xl object-cover grayscale transition duration-500 hover:grayscale-0 hover:scale-[1.02]" />
          </Reveal>
        </div>
        <div className="md:col-span-5">
          <Reveal delay={0.1}>
            <img src="https://source.unsplash.com/featured/?team,office&id=2" alt="Colleagues collaborating" className="aspect-[16/10] w-full rounded-2xl object-cover grayscale transition duration-500 hover:grayscale-0 hover:scale-[1.02]" />
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-surface/40 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="font-display text-5xl leading-[1.02] sm:text-6xl">Our belief.</h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                African businesses don't need bloated agency contracts. They need
                fast, beautiful, intelligent software — built by people who
                understand the market and respect their time and money.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="grid gap-px overflow-hidden rounded-2xl border hairline bg-border">
              {[
                { t: "Speed", d: "72-hour launches as the baseline, not the exception." },
                { t: "Honesty", d: "Transparent pricing. Clear scope. No retainer traps." },
                { t: "Craft", d: "Every site we ship is one we'd put our own name on." },
                { t: "Leverage", d: "Automation that compounds — work done once, forever." },
              ].map((v) => (
                <li key={v.t} className="bg-background p-6">
                  <p className="font-display text-2xl">{v.t}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
