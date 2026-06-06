import { useState } from "react";

type Msg = { role: "bot" | "user"; text: string };

const seed: Msg[] = [
  {
    role: "bot",
    text: "Hi 👋 I'm Angie from Revero's live chat. Ask me about websites, SEO, automation, pricing or delivery.",
  },
];

const lowConfidence =
  "I want to make sure you get the best answer. Let me hand you to the Revero team on WhatsApp.";

function answer(q: string): string | null {
  const s = q.toLowerCase();
  if (/(price|cost|how much|pricing|r\d|rand)/.test(s))
    return "Websites start at R1,000 (was R3,500 — Limited Time offer). Includes custom design, SEO setup, mobile optimization and Google indexing.";
  if (/(seo|google|rank)/.test(s))
    return "Every Revero site ships with technical SEO, fast loading, mobile optimization and Google indexing assistance — so you start ranking from day one.";
  if (/(auto|n8n|workflow|ai)/.test(s))
    return "Our automation suite covers leads, CRM, WhatsApp, email, support and internal workflows — powered by n8n and AI agents.";
  if (/(deliver|fast|how long|turnaround|time)/.test(s))
    return "Most websites launch within 72 hours. Larger builds get a custom timeline at kickoff.";
  if (/(contact|whatsapp|phone|call|email)/.test(s))
    return "WhatsApp 071 331 5825 — fastest way to reach us. Based in Sandton, serving worldwide.";
  if (/(app|mobile)/.test(s))
    return "We build custom mobile apps on quote. Tell us about your idea on WhatsApp and we'll scope it.";
  return null;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>(seed);

  const send = () => {
    const q = input.trim();
    if (!q) return;
    const reply = answer(q) ?? lowConfidence;
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "bot", text: reply }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat"
        className="fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center rounded-full border hairline glass shadow-glow transition hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.2A8 8 0 1 1 21 12Z" />
        </svg>
      </button>

      {open && (
        <div className="fixed bottom-20 left-5 z-40 flex h-[480px] w-[340px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border hairline glass shadow-glow">
          <div className="flex items-center justify-between border-b hairline px-4 py-3">
            <div>
              <p className="text-sm font-semibold">Angie · Live Chat</p>
              <p className="text-[11px] text-muted-foreground">Usually replies in seconds</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground" aria-label="Close">
              ✕
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "bot"
                    ? "bg-secondary text-foreground"
                    : "ml-auto bg-foreground text-background"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="border-t hairline p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask anything…"
                className="flex-1 rounded-full border hairline bg-transparent px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground/40"
              />
              <button
                onClick={send}
                className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all duration-300 hover:bg-emerald-500 hover:text-black hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              >
                Send
              </button>
            </div>
            <a
              href="https://wa.me/27713315825"
              target="_blank"
              rel="noreferrer"
              className="mt-2 block text-center text-[11px] text-muted-foreground hover:text-foreground"
            >
              Need human help? Chat with Revero on WhatsApp. →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
