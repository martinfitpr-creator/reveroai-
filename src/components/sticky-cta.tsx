import { useEffect, useState } from "react";

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <div className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl border hairline glass px-4 py-3 shadow-glow sm:hidden">
        <p className="text-xs text-muted-foreground">
          72-hour launch · <span className="text-foreground">R1000</span>
        </p>
        <a
          href="https://wa.me/27713315825"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
        >
          Start Now
        </a>
      </div>
    </div>
  );
}
