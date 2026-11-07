import { about } from "@/content/site";
import { Container, Label } from "@/components/ui";

/** Our team: the claim, what's behind it, and four things that set the team apart. */
export function About() {
  return (
    <section id="team" className="border-t border-line py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div className="flex flex-col gap-6">
            <Label>{about.label}</Label>
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl">{about.title}</h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-muted">{about.body}</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.points.map((point) => (
            <div key={point.title} className="flex flex-col gap-2 bg-canvas p-6">
              <h3 className="text-[15px] font-semibold">{point.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{point.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
