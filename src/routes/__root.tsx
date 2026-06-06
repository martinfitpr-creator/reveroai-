import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site-nav";
import { SiteFooter } from "../components/site-footer";
import { WhatsAppFab } from "../components/whatsapp-fab";
import { ChatWidget } from "../components/chat-widget";
import { StickyCta } from "../components/sticky-cta";
import bgVideo from "../assets/bg-video.mp4.asset.json";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Revero — Websites & Automation for African Business Growth" },
      {
        name: "description",
        content:
          "Premium websites, SEO, review funnels and intelligent automation built for African businesses. 72-hour launch. Based in Sandton, serving worldwide.",
      },
      { name: "author", content: "Revero" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Revero — Websites & Automation for African Business Growth" },
      { name: "twitter:title", content: "Revero — Websites & Automation for African Business Growth" },
      { name: "description", content: "Revero Growth Suite builds premium websites and automations for African businesses to drive growth." },
      { property: "og:description", content: "Revero Growth Suite builds premium websites and automations for African businesses to drive growth." },
      { name: "twitter:description", content: "Revero Growth Suite builds premium websites and automations for African businesses to drive growth." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0c28eb3a-6e02-45db-ac19-a5038be501d2/id-preview-aeedfabf--3dc4b18b-a831-4834-b9f5-4b9177045b55.lovable.app-1780404326344.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0c28eb3a-6e02-45db-ac19-a5038be501d2/id-preview-aeedfabf--3dc4b18b-a831-4834-b9f5-4b9177045b55.lovable.app-1780404326344.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <video
        className="fixed inset-0 -z-50 h-full w-full object-cover pointer-events-none animate-bg-pulse"
        style={{ filter: "blur(4px) saturate(2.2) hue-rotate(-10deg) brightness(1.35)" }}
        src={bgVideo.url}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div
        aria-hidden
        className="fixed inset-0 -z-40 pointer-events-none animate-bg-pulse"
        style={{ background: "radial-gradient(ellipse at center, oklch(0.78 0.28 145 / 0.35), transparent 70%)", mixBlendMode: "screen" }}
      />
      <SiteNav />
      <main className="pt-20">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <ChatWidget />
      <StickyCta />
    </QueryClientProvider>
  );
}
