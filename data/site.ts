// Single source of personal info. Swap these for your real details.
export const site = {
  name: "Pudinan",
  role: "UI/UX Designer",
  location: "Bangkok, Thailand",
  email: "gut.pudinan@gmail.com",
  // Used for metadata / OG. Change to your real domain when you deploy.
  url: "https://pudinan.design",
  description:
    "UI/UX designer crafting immersive, motion-driven digital products that people remember — not just use.",
  // Big kinetic hero headline, one word per line.
  headline: ["Designing", "immersive", "experiences"],
  about: [
    "I'm a product designer focused on the space where interaction, motion and craft meet. I design interfaces that feel alive — responsive to touch, considered in every transition, and grounded in real user needs.",
    "Over the last few years I've shipped end-to-end work across fintech, wellness and commerce: from research and IA through to high-fidelity prototypes and design systems that scale.",
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "Email", href: "mailto:gut.pudinan@gmail.com" },
  ],
  skills: {
    Design: [
      "Product design",
      "Interaction design",
      "Design systems",
      "Prototyping",
      "User research",
    ],
    Tools: ["Figma", "Framer", "Spline", "After Effects", "Webflow"],
    Code: ["HTML / CSS", "React", "Tailwind", "Three.js"],
  },
} as const;

export type Site = typeof site;
