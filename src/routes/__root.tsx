import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, useRouter, HeadContent, Scripts, Link } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/hooks/use-language";
import { Chatbot } from "@/components/chatbot/Chatbot";
import favicon16 from "@/assets/favicon-16.png";
import favicon32 from "@/assets/favicon-32.png";
import favicon48 from "@/assets/favicon-48.png";
import favicon64 from "@/assets/favicon-64.png";
import favicon180 from "@/assets/favicon-180.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl font-bold text-foreground">404</h1>
        <p className="mt-4 text-muted-foreground">Page not found.</p>
        <Link to="/" className="mt-6 inline-block rounded-md bg-brand-blue px-4 py-2 text-white">Go home</Link>
      </div>
    </div>
  );
}
function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl font-bold text-foreground">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 rounded-md bg-brand-blue px-4 py-2 text-white">Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Oasis ENT Center — Otolaryngology, Head & Neck Surgery" },
        { name: "description", content: "Oasis ENT Center provides comprehensive ear, nose, throat, and head & neck surgical care across Arizona, Florida and Minnesota." },
        { property: "og:title", content: "Oasis ENT Center" },
        { property: "og:type", content: "website" },
      ],
      links: [
        { rel: "icon", type: "image/png", sizes: "16x16", href: favicon16 },
        { rel: "icon", type: "image/png", sizes: "32x32", href: favicon32 },
        { rel: "icon", type: "image/png", sizes: "48x48", href: favicon48 },
        { rel: "icon", type: "image/png", sizes: "64x64", href: favicon64 },
        { rel: "apple-touch-icon", sizes: "180x180", href: favicon180 },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700;800&family=Inter:wght@400;500;600;700&display=swap" },
        { rel: "stylesheet", href: appCss },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="font-sans text-foreground bg-background transition-colors duration-300">
          {children}
        </div>
        <Scripts />
      </body>
    </html>
  );
}
function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Header />
        <Outlet />
        <Footer />
        <Chatbot />
        <Toaster position="top-center" />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
