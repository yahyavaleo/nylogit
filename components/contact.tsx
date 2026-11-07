import { contact, whatsapp } from "@/content/site";
import { Flag } from "@/components/flag";
import { Arrow, Container, Label } from "@/components/ui";

/** Contact: the three offices, each a tap away on WhatsApp. */
export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-6">
          <Label>{contact.label}</Label>
          <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-6xl">{contact.title}</h2>
          <p className="text-lg text-muted">{contact.lead}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {contact.offices.map((office) => (
            <a
              key={office.place}
              href={whatsapp(office.whatsapp)}
              target="_blank"
              rel="noopener"
              className="group flex flex-col justify-between gap-10 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-edge hover:bg-raised"
            >
              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.14em] text-muted uppercase">
                  <Flag code={office.country} />
                  {office.place}
                </span>
                <p className="text-lg leading-snug font-medium">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
              <span className="flex items-center gap-2 text-[15px]">
                <span className="text-muted">WhatsApp</span>
                {office.whatsapp}
                <Arrow className="ml-auto text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
