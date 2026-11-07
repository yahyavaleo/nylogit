import { company, process } from "@/content/site";
import { Container, Label } from "@/components/ui";

/** Our working motto, large, and the three steps behind it. */
export function Motto() {
  const [think, done] = company.motto.split(" ");
  return (
    <section className="border-t border-line py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-6">
          <Label>{process.label}</Label>
          <p className="text-[clamp(3.5rem,12vw,9rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
            {think} <span className="text-accent">{done}</span>
          </p>
        </div>
        <ol className="grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {process.steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span className="font-mono text-[13px] text-muted">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">{step.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
