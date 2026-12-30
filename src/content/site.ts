export const site = {
  name: "Cedar",
  legalName: "Cedar Creative Lab",
  title: "Cedar — Global Lifestyle & Influencer Marketing",
  description:
    "Cedar helps brands become part of the way people live, through influencer marketing, global market entry, content, social, paid advertising and events.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cedarcreativelab.com",
  /** The test site must not show up in search results. */
  indexable: process.env.NEXT_PUBLIC_SITE_ENV !== "dev",
  email: "contact@cedarcreativelab.com",
  phone: "+15715280711",
  location: "Austin · Worldwide",
};

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const services = [
  {
    name: "Influencer Marketing",
    description:
      "Creator sourcing, gifting, paid partnerships and ambassador programs — matching your brand with voices your audience already trusts.",
  },
  {
    name: "Global Market Entry",
    description:
      "Positioning, localization and channel planning for brands entering new markets — including Chinese brands going global.",
  },
  {
    name: "Content Creation",
    description:
      "Photography, video, and copy that captures the atmosphere of your space and the essence of your brand.",
  },
  {
    name: "Social Media",
    description:
      "Community building and content calendars that make your channels feel like an extension of your brand.",
  },
  {
    name: "Paid Advertising",
    description:
      "Precision-targeted Meta, Google and TikTok campaigns engineered for return — reaching the right audience in the right market.",
  },
  {
    name: "Offline Events",
    description:
      "Pop-ups, launch parties, creator meetups and brand experiences — bringing your brand to life in person, in Austin and in new markets.",
  },
];

/** `icon` holds the path data of a 28×28 line icon. */
export const goals = [
  {
    name: "Boost Awareness",
    description: "Get your brand seen and remembered",
    icon: "M2 14s4.5-8 12-8 12 8 12 8-4.5 8-12 8S2 14 2 14z M17.5 14a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z",
  },
  {
    name: "Lift Conversion",
    description: "Improve conversion rate & drive sales",
    icon: "M3 21l7-7 4 4 11-11 M18 7h7v7",
  },
  {
    name: "Start from Zero",
    description: "Build a brand from the ground up",
    icon: "M14 24V12 M14 14c0-5-3-7-8-7 0 5 3 7 8 7z M14 17c0-4 2.5-6 7-6 0 4-2.5 6-7 6z",
  },
  {
    name: "Refresh Your Brand",
    description: "Update and reposition what you've built",
    icon: "M23 12a9 9 0 0 0-16-4 M6 3v5h5 M5 16a9 9 0 0 0 16 4 M22 25v-5h-5",
  },
];

export const stats = [
  { value: "3×", label: "Average engagement lift" },
  { value: "40+", label: "Brands served" },
  { value: "$2M+", label: "Ad spend managed" },
  { value: "98%", label: "Client retention rate" },
];
