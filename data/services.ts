import type { IconKey } from "./icons";

export type Service = {
  id: string;
  icon: IconKey;
  name: string;
  line: string;
  options: string[];
};

export const services: Service[] = [
  {
    id: "moe",
    icon: "orb",
    name: "Moe",
    line: "An AI assistant that runs your admin.",
    options: ["WhatsApp & email", "Quotes & follow-ups", "Bookings", "Everything", "Everything + calls"],
  },
  {
    id: "websites",
    icon: "page",
    name: "Websites",
    line: "From one page to a full online store.",
    options: ["Landing page", "Business website", "Bookings & galleries", "Online store"],
  },
  {
    id: "branding",
    icon: "pen",
    name: "Branding & design",
    line: "Logos, profiles, posters and more.",
    options: ["Logo", "Logo + landing page", "Company profile", "CI manual", "Posters & social graphics"],
  },
  {
    id: "social",
    icon: "chat",
    name: "Social media",
    line: "Monthly content, handled.",
    options: ["Social Starter", "Social Growth"],
  },
  {
    id: "apps",
    icon: "phone",
    name: "Apps",
    line: "Web apps and iOS + Android.",
    options: ["Web app / PWA", "iOS + Android app", "Not sure yet"],
  },
  {
    id: "care",
    icon: "shield",
    name: "Website care",
    line: "Hosting, SSL, backups and small edits.",
    options: ["Basic", "Plus"],
  },
];

export const timings = ["As soon as possible", "This month", "Just exploring"];
