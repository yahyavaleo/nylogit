import { hero } from "@/content/site";
import { Arrow, button, Container } from "@/components/ui";

/** The opening: what we do in two lines, and the two ways on. */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* A faint grid that fades out, so the top has depth without a picture. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-[size:72px_72px] opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_30%,black,transparent)]"
      />
      <Container className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center gap-10 py-24">
        <h1 className="text-[clamp(3.25rem,10vw,8rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
          {hero.title[0]}
          <br />
          <span className="text-muted">{hero.title[1]}</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">{hero.lead}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className={button.primary}>
            Start a conversation
            <Arrow />
          </a>
          <a href="#work" className={button.secondary}>
            Explore our work
          </a>
        </div>
      </Container>
    </section>
  );
}
