import { useEffect, useState } from "react";

export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href="https://wa.me/27713315825?text=Hi%20Revero%2C%20I%27d%20like%20a%20website."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Revero on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 transition-all duration-700 ${
        show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <span className="group flex items-center gap-3 rounded-full border hairline bg-foreground py-3 pl-3 pr-5 text-background shadow-glow">
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--whatsapp)] text-background">
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[var(--whatsapp)] opacity-40" />
        </span>
        <span className="text-sm font-semibold">Chat With Revero</span>
      </span>
    </a>
  );
}
