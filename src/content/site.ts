import { services } from "./services";
import { products } from "./products";
import { faq } from "./faq";

export const site = {
  name: "NY Logit",
  url: "https://nylogit.com",
  title: "NY Logit | Automation and Growth for Brands Going Global",
  description:
    "NY Logit automates operations and accelerates growth for brands going to global markets, with AI products, growth marketing, SEO and GEO, and custom software.",
  email: "contact@nylogit.com",
  phone: "+44 7497 132928",
  image: "/og.png",
};

const id = (name: string) => `${site.url}/#${name}`;

export const organization = {
  "@type": "Organization",
  "@id": id("organization"),
  name: site.name,
  alternateName: "nylogit",
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 },
  image: `${site.url}${site.image}`,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Pakistan"],
  founder: {
    "@type": "Person",
    name: "Yahya Mateen",
    jobTitle: "Founder",
    sameAs: ["https://linkedin.com/in/yahyamateen"],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phone,
    availableLanguage: ["English"],
  },
  sameAs: ["https://linkedin.com/company/nylogit", "https://yahyamateen.substack.com", "https://github.com/yahyavaleo"],
  knowsAbout: [...services.map(({ name }) => name), "AI agents", "Shopify", "Market entry"],
  owns: products.map(({ name, href }) => ({ "@type": "SoftwareApplication", name, url: href, applicationCategory: "BusinessApplication" })),
};

export const website = {
  "@type": "WebSite",
  "@id": id("website"),
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": id("organization") },
};

export const faqPage = {
  "@type": "FAQPage",
  "@id": id("faq"),
  url: `${site.url}/`,
  isPartOf: { "@id": id("website") },
  mainEntity: faq.items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};
