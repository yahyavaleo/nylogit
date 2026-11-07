import { company } from "@/content/site";
import { Container, Wordmark } from "@/components/ui";

/** The foot of the page: the name, the same links as the header, and the motto. */
export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Wordmark />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted">
          <a href="#team" className="hover:text-ink">Our team</a>
          <a href="#work" className="hover:text-ink">Our work</a>
          <a href="#contact" className="hover:text-ink">Contact</a>
          <a href={company.memberLogin} className="hover:text-ink">Member login</a>
        </nav>
        <p className="flex flex-col gap-1 text-[13px] text-muted md:items-end">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span className="font-mono tracking-[0.08em] text-ink/80">{company.motto}</span>
        </p>
      </Container>
    </footer>
  );
}
