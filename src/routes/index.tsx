import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

const title = "Emmanuel — Développeur Web Junior";
const description =
  "Emmanuel, développeur web junior passionné par le numérique et la création web. Découvrez mes projets.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground">
      <div aria-hidden="true" className="bg-glow-accent pointer-events-none absolute inset-0" />

      <section className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <h1 className="animate-fade-up font-display text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
          Emmanuel
          <span aria-hidden="true" className="text-primary">.</span>
        </h1>

        <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground [animation-delay:150ms] sm:text-lg md:text-xl">
          <span className="font-medium text-foreground">Développeur Web Junior</span>
          <span className="mx-3 text-primary">|</span>
          Passionné par le numérique et la création web.
        </p>

        <div className="animate-fade-up mt-10 [animation-delay:300ms]">
          <Button
            type="button"
            size="lg"
            className="h-12 rounded-lg px-8 text-base font-semibold shadow-accent transition-transform hover:-translate-y-0.5"
          >
            Voir mes projets
          </Button>
        </div>
      </section>
    </main>
  );
}
