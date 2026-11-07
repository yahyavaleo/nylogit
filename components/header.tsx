import { company } from "@/content/site";
import { Arrow, Container, Wordmark } from "@/components/ui";

const links = [
  { href: "#team", label: "Our team" },
  { href: "#work", label: "Our work" },
  { href: "#contact", label: "Contact" },
];

/** Across the top, staying put: the name, the sections, and Member login for the people who use our software. */
export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-canvas/75 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label={`${company.name}, back to top`}>
          <Wordmark />
        </a>
        <nav aria-label="Sections" className="flex items-center gap-1">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hidden rounded-full px-3.5 py-2 text-[14px] text-muted transition-colors hover:text-ink sm:block">
              {link.label}
            </a>
          ))}
          <a href={company.memberLogin} className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-edge px-4 text-[14px] font-medium transition-colors hover:border-muted/60 hover:bg-raised">
            Member login
            <Arrow />
          </a>
        </nav>
      </Container>
    </header>
  );
}
