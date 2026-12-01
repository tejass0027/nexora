export const site = {
  name: "NEXORA Skilltech",
  shortName: "NEXORA",
  tagline: "Bridging Students with Industry.",
  description:
    "NEXORA Skilltech connects engineering and diploma students with genuine, industry-oriented internships — with mentorship before you start and progress monitoring throughout.",
  url: "https://nexoraskilltech.com",
  year: 2026,
  contact: {
    email: "nexoraskilltech2027@gmail.com",
    phone: "8660608256",
    phoneDisplay: "+91 86606 08256",
    instagram: "_nexora.skilltech",
    instagramUrl: "https://www.instagram.com/_nexora.skilltech/",
  },
} as const;

export type NavLink = { label: string; href: string; description?: string };

export const audienceLinks: NavLink[] = [
  {
    label: "For Students",
    href: "/students",
    description: "Find genuine internships and become industry-ready.",
  },
  {
    label: "For Colleges",
    href: "/colleges",
    description: "Give your students structured industry exposure.",
  },
  {
    label: "Industry Partners",
    href: "/industry-partners",
    description: "Meet motivated, pre-mentored interns.",
  },
];

export const primaryNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Internships", href: "/internships" },
  { label: "How It Works", href: "/how-it-works" },
];

export const ctaLinks = {
  register: { label: "Register as Student", href: "/register" },
  partner: { label: "Partner with Us", href: "/partner-enquiry" },
  contact: { label: "Contact Us", href: "/contact" },
};
