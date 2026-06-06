import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="gap-2 flex items-center justify-start">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground text-background font-display text-lg shadow bg-black/0 text-black/0">
                {"\n"}
              </span>
              <span className="text-sm font-semibold tracking-[0.18em]">revero.</span>
            </div>
            <p className="mt-5 max-w-sm text-balance text-muted-foreground">
              Premium websites and intelligent automation built for African
              business growth. Sandton, Johannesburg - serving the world.
            </p>
            <a
              href="https://wa.me/27713315825"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--whatsapp)]" />
              WhatsApp · 071 331 5825
            </a>
          </div>

          <FooterCol
            title="Services"
            items={[
              { label: "Business Websites", to: "/services" },
              { label: "SEO Optimization", to: "/services" },
              { label: "Review Funnels", to: "/services" },
              { label: "Automation", to: "/automation" },
              { label: "AI Integrations", to: "/automation" },
            ]}
          />
          <FooterCol
            title="Company"
            items={[
              { label: "About", to: "/about" },
              { label: "Pricing", to: "/pricing" },
              { label: "Contact", to: "/contact" },
            ]}
          />
          <FooterCol
            title="Legal"
            items={[
              { label: "Terms", to: "/" },
              { label: "Privacy", to: "/" },
            ]}
          />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t hairline pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center text-center">
          <p>© {new Date().getFullYear()} Revero. Sandton, Johannesburg.</p>
          <p className="tracking-[0.2em] text-base">Operating Worldwide</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; to: string }[];
}) {
  return (
    <div className="md:col-span-2">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link
              to={i.to}
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
