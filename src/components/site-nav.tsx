import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/automation", label: "Automation" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl border hairline glass px-4 py-3 transition-all ${
            scrolled ? "shadow-glow" : ""
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5">
            <span className="text-sm font-semibold tracking-[0.22em]">revero.</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&.active]:text-foreground"
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/27713315825"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border hairline px-3.5 py-1.5 text-xs text-muted-foreground transition hover:bg-secondary hover:text-foreground sm:inline-flex"
            >
              071 331 5825
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              Get In Touch
              <span aria-hidden>→</span>
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="ml-1 grid h-9 w-9 place-items-center rounded-md border hairline md:hidden"
            >
              <span className="block h-px w-4 bg-foreground" />
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-2 rounded-2xl border hairline glass p-2 md:hidden">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
