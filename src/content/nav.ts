import { industries } from "./industries";
import { links } from "./links";
import { services } from "./services";

export const panels = [
  {
    id: "services",
    label: "Services",
    items: services.map(({ name, slug }) => ({ name, href: `/#${slug}` })),
    card: { lead: "Go to market", highlight: "faster", line: "Software and automation for brands going to market." },
  },
  {
    id: "industries",
    label: "Industries",
    items: industries.map((name) => ({ name, href: links.industries })),
    card: { lead: "Built for", highlight: "real operations", line: "Trade, logistics, finance, recruitment and telecom." },
  },
];
