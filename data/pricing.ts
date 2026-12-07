import type { IconKey } from "./icons";

export type PriceCard = {
  service: string;
  from: string;
  line: string;
  finderId: string;
  icon: IconKey;
  video?: { src: string; poster: string; label: string; title: string };
};

export const priceCards: PriceCard[] = [
  {
    service: "Starter website",
    from: "R3,500",
    line: "One page, mobile-first, call + WhatsApp buttons, Google-ready.",
    finderId: "websites",
    icon: "page",
  },
  {
    service: "Business website",
    from: "R6,500",
    line: "Multi-page: services, gallery, quote form.",
    finderId: "websites",
    icon: "pages",
  },
  {
    service: "Professional website",
    from: "R9,500",
    line: "Booking and enquiry forms, packages, galleries.",
    finderId: "websites",
    icon: "calendar",
  },
  {
    service: "Online store",
    from: "R12,500",
    line: "Products, checkout, payments.",
    finderId: "websites",
    icon: "bag",
  },
  {
    service: "Moe AI assistant",
    from: "R3,500/month",
    line: "WhatsApp, email, quotes, follow-ups and bookings. + Calls from R5,500/month.",
    finderId: "moe",
    icon: "orb",
  },
  {
    service: "Apps & custom software",
    from: "R15,000",
    line: "Web apps from R15,000 · mobile apps from R35,000.",
    finderId: "apps",
    icon: "phone",
    video: {
      src: "/video/napkin-to-pocket.mp4",
      poster: "/video/napkin-to-pocket-poster.jpg",
      label: "Watch: napkin to pocket",
      title: "From napkin to pocket: how MOE Media builds apps",
    },
  },
];

export const extras: { service: string; from: string; finderId: string; icon: IconKey }[] = [
  { service: "Logo", from: "R1,500", finderId: "branding", icon: "pen" },
  { service: "Logo + starter site", from: "R5,000", finderId: "branding", icon: "pen" },
  { service: "Social media", from: "R2,000/month", finderId: "social", icon: "chat" },
  { service: "Website care", from: "R800/month", finderId: "care", icon: "shield" },
];
