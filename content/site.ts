/**
 * Everything the site says, in one place: change the words here, not in the components. New projects, papers or
 * people get their own lists here as the site grows.
 */

export const company = {
  name: "NY Logit",
  motto: "Think. Done.",
  url: "https://www.nylogit.com",
  memberLogin: "https://sales.nylogit.com",
};

export const hero = {
  title: ["Complex ideas.", "Elegantly built."],
  lead: "We are a premier development team creating dependable software and digital systems for ambitious organisations across international markets.",
};

export const about = {
  label: "Our team",
  title: "Built for businesses that refuse to stand still.",
  body: "We bring together strategy, engineering and digital execution under one roof. Our multinational project experience helps us design software that is commercially useful, technically sound and ready to scale.",
  points: [
    { title: "Global perspective", text: "Delivery experience across the UAE, UK, Pakistan and wider markets." },
    { title: "Owned software", text: "Purpose-built platforms we own, shaped around real operating needs." },
    { title: "Senior delivery", text: "A focused team with high standards for product and engineering quality." },
    { title: "One accountable team", text: "From idea and interface to implementation and continuous improvement." },
  ],
};

export const work = {
  label: "Our work",
  title: "Software that moves the business forward.",
  /** The product shown large at the top of Our work, with its screenshots in public/work. */
  featured: {
    tag: "Live product",
    name: "Sales AI",
    text: "Order-taking, invoicing and stock for distribution businesses. Sales representatives book orders on their phones, online or off; billing reviews and invoices them; head office follows stock, prices and sales.",
    points: ["Orders booked offline in the field", "Invoices with every tax worked out", "Stock, purchases and ten reports", "Each company's data kept apart"],
    href: "https://sales.nylogit.com",
    url: "sales.nylogit.com",
    desktop: { src: "/work/sales-ai-desktop.webp", alt: "Sales AI's Overview: today's net sales, daily sales, hourly orders and the orders waiting to invoice" },
    phone: { src: "/work/sales-ai-phone.webp", alt: "Reviewing an order on a phone, with a changed price flagged" },
  },
  areasTitle: "What we build",
  areas: [
    { title: "Financial Software", text: "Clear, controlled systems for financial operations, reporting, workflows and management visibility." },
    { title: "Wholesale Networks", text: "Connected ordering, inventory, distribution and customer-management tools built for operational scale." },
    { title: "Learning Platforms", text: "Modern learning-management systems for education, training, structured content and learner progress." },
  ],
};

export const process = {
  label: "Our working motto",
  steps: [
    { title: "Understand", text: "We begin with the real business problem, the people involved and the result that matters." },
    { title: "Design", text: "We translate complexity into a clear product experience and a practical technical plan." },
    { title: "Deliver", text: "We build, test and refine until the solution works confidently in the real world." },
  ],
};

export const contact = {
  label: "Contact",
  title: "Let’s build what comes next.",
  lead: "Choose your nearest office or message us directly on WhatsApp.",
  // `country` picks the flag shown beside the office.
  offices: [
    { place: "Dubai", country: "ae", lines: ["Office 101", "Deira, Dubai"], whatsapp: "+971 55 203 8250" },
    { place: "London", country: "gb", lines: ["38 Ernest Avenue", "London, SE27 0DJ"], whatsapp: "+44 7497 132928" },
    { place: "Lahore", country: "pk", lines: ["14 Street, Orchard-1, Paragon City", "Lahore, Pakistan"], whatsapp: "+92 315 7281353" },
  ] as { place: string; country: "ae" | "gb" | "pk"; lines: string[]; whatsapp: string }[],
};

/** A WhatsApp chat link for a number as written, "+971 55 203 8250". */
export function whatsapp(number: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}`;
}
