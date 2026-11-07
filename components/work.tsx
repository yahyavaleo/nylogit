/* eslint-disable @next/next/no-img-element -- a static export has no image optimiser */
import { work } from "@/content/site";
import { Arrow, button, Container, Label } from "@/components/ui";

/** Our work: the product we're proudest of, shown as it really looks, then the areas we build in. */
export function Work() {
  const product = work.featured;
  return (
    <section id="work" className="border-t border-line py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-6">
          <Label>{work.label}</Label>
          <h2 className="max-w-2xl text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl">{work.title}</h2>
        </div>

        <article className="grid gap-12 overflow-hidden rounded-3xl border border-line bg-surface p-7 md:p-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:items-center lg:gap-14">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-[12px] tracking-[0.14em] text-accent uppercase">{product.tag}</span>
            <div className="flex flex-col gap-3">
              <h3 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">{product.name}</h3>
              <p className="text-[16px] leading-relaxed text-muted">{product.text}</p>
            </div>
            <ul className="flex flex-col gap-2.5 text-[15px]">
              {product.points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="size-2 shrink-0 rotate-45 bg-accent" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <a href={product.href} className={`${button.primary} self-start`}>
              Visit {product.name}
              <Arrow />
            </a>
          </div>

          {/* The web application in a browser window, with the phone in front of its corner. */}
          <div className="relative pb-10 sm:pr-16 lg:pb-12">
            <figure className="overflow-hidden rounded-xl border border-edge bg-canvas shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
              <div className="flex h-8 items-center gap-1.5 border-b border-line px-3">
                <span className="size-2.5 rounded-full bg-edge" />
                <span className="size-2.5 rounded-full bg-edge" />
                <span className="size-2.5 rounded-full bg-edge" />
                <span className="mx-auto rounded-md bg-raised px-3 py-0.5 font-mono text-[11px] text-muted">{product.url}</span>
              </div>
              <img src={product.desktop.src} alt={product.desktop.alt} width={1600} height={956} className="block w-full" loading="lazy" />
            </figure>
            <figure className="absolute right-0 bottom-0 w-[30%] max-w-48 overflow-hidden rounded-[22px] border-[5px] border-raised bg-canvas shadow-[0_24px_60px_-20px_rgb(0_0_0/0.95)] ring-1 ring-edge max-sm:hidden">
              <img src={product.phone.src} alt={product.phone.alt} width={780} height={1688} className="block w-full" loading="lazy" />
            </figure>
          </div>
        </article>

        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-semibold tracking-[-0.01em]">{work.areasTitle}</h3>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {work.areas.map((area, index) => (
              <div key={area.title} className="flex flex-col gap-3 bg-canvas p-7">
                <span className="font-mono text-[13px] text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h4 className="text-lg font-semibold tracking-[-0.01em]">{area.title}</h4>
                <p className="text-[15px] leading-relaxed text-muted">{area.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
