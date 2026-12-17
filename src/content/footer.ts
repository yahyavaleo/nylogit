import { services } from "./services";
import { products } from "./products";
import { industries } from "./industries";
import { links } from "./links";

export const footer = {
  substack: {
    href: links.articles,
    lines: ["Read our publications on Substack →", "Subscribe to our newsletter"],
  },
  contact: {
    title: "Contact",
    email: "contact@nylogit.com",
    phones: [
      { country: "UAE", flag: "ae", number: "+971 55 203 8250" },
      { country: "UK", flag: "gb", number: "+44 7497 132928" },
      { country: "Pakistan", flag: "pk", number: "+92 315 7281353" },
    ],
  },
  columns: [
    {
      title: "Services",
      links: services.map(({ name, slug }) => ({ name, href: `/#${slug}` })),
    },
    {
      title: "Products",
      links: products.map(({ name, href }) => ({ name, href, external: true })),
    },
    {
      title: "Industries",
      links: industries.map((name) => ({ name, href: links.industries })),
    },
    {
      title: "Company",
      links: [
        { name: "Privacy policy", href: "/privacy-policy" },
        { name: "Legal notice", href: "/legal-notice" },
        { name: "llms.txt", href: "/llms.txt" },
      ],
    },
  ],
  social: [
    { name: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/company/nylogit" },
    { name: "Substack", icon: "substack", href: links.articles },
    { name: "GitHub", icon: "github", href: "https://github.com/yahyavaleo" },
  ],
  keep: "Keep in touch",
  copyright: "© 2026 nylogit",
};
