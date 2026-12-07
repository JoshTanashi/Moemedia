export const ICONS = {
  page: "/assets/icons/page.png",
  pages: "/assets/icons/pages.png",
  calendar: "/assets/icons/calendar.png",
  bag: "/assets/icons/bag.png",
  orb: "/assets/icons/orb.png",
  phone: "/assets/icons/phone.png",
  pen: "/assets/icons/pen.png",
  chat: "/assets/icons/chat.png",
  shield: "/assets/icons/shield.png",
} as const;

export type IconKey = keyof typeof ICONS;
