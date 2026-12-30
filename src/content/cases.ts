import type { StaticImageData } from "next/image";
import heybike1 from "@images/heybike-1.jpg";
import heybike2 from "@images/heybike-2.jpg";
import heybike3 from "@images/heybike-3.jpg";
import nexsolace1 from "@images/nexsolace-1.jpg";
import nexsolace2 from "@images/nexsolace-2.jpg";
import nexsolace3 from "@images/nexsolace-3.jpg";
import twr1 from "@images/twr-1.jpg";
import twr2 from "@images/twr-2.jpg";

export type CaseImage = { src: StaticImageData; alt: string };

export type CaseStudy = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  /** How the images are arranged on the home page. */
  layout: "gallery" | "mosaic" | "duo";
  images: CaseImage[];
  /** Shown on the case page once filled in, e.g. "Challenge", "Strategy". */
  sections?: { title: string; body: string }[];
  /** Shown on the case page once filled in. Use figures the client has approved. */
  results?: { value: string; label: string }[];
};

export const cases: CaseStudy[] = [
  {
    slug: "nexsolace",
    name: "Nexsolace",
    category: "Pet Care",
    description:
      "NEXSOLACE is a pet wellness brand dedicated to making everyday pet health monitoring more accessible. To build brand awareness and connect with the U.S. pet community, we brought the brand to life through an in-person event in Los Angeles and a targeted influencer marketing campaign.",
    tags: ["Influencer Marketing", "Offline Event", "Social"],
    layout: "gallery",
    images: [
      { src: nexsolace1, alt: "Nexsolace Pawsport pet adventure passport held at an event" },
      { src: nexsolace2, alt: "Pet parents and a dog at the Nexsolace event booth" },
      { src: nexsolace3, alt: "Nexsolace Echo E1 device on its box" },
    ],
  },
  {
    slug: "heybike",
    name: "Heybike",
    category: "Electric Mobility",
    description:
      "A fast-growing e-bike brand built on making electric riding accessible and joyful. We turned that spirit into creator-led content and performance campaigns that put the bikes in the hands of everyday riders.",
    tags: ["Influencer Marketing", "Paid Ads", "Content"],
    layout: "mosaic",
    images: [
      { src: heybike1, alt: "Heybike Instagram account shown on a phone" },
      { src: heybike2, alt: "Heybike partner event pins" },
      { src: heybike3, alt: "Heybike e-bikes at a brand event" },
    ],
  },
  {
    slug: "together-women-rise",
    name: "Together Women Rise",
    category: "Nonprofit",
    description:
      "A community of women and allies advancing gender equality through collective giving. We helped tell its story and grow its supporter community through storytelling-led content and social.",
    tags: ["Storytelling", "Social", "Community"],
    layout: "duo",
    images: [
      { src: twr1, alt: "Together Women Rise virtual Volunteer Fair poster" },
      { src: twr2, alt: "Together Women Rise Instagram profile" },
    ],
  },
];
