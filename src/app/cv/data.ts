import { EMAIL } from "../3d/data";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "../site";

// The CV's only source: the preview, the /cv page and the PDF all come from it.
// After a change, open /cv, print it to PDF (A4, background graphics on, browser
// headers and footers off) and replace public/Filippo_Grochala_CV.pdf.
export const CV_PATH = "/Filippo_Grochala_CV.pdf";

type CvLinkItem = { label: string; href: string };

// Absolute, because they also have to work inside the PDF
const portfolio3d = { label: "3D portfolio", href: `${SITE_URL}/3d` };

export const cv: {
  name: string;
  title: string;
  place: string;
  links: CvLinkItem[];
  profile: string;
  experience: {
    role: string;
    place?: string;
    period: string;
    points: { text: string; link?: CvLinkItem }[];
  }[];
  projects: { name: string; href?: string; description: string; stack: string }[];
  skills: { area: string; items: string }[];
  education: { title: string; school: string; period: string; grade: string };
  languages: string;
} = {
  name: "Filippo Grochala",
  title: "Full-stack Developer & 3D Artist",
  place: "Sicily, Italy (remote)",
  links: [
    { label: EMAIL, href: `mailto:${EMAIL}` },
    { label: "filippodude.com", href: SITE_URL },
    portfolio3d,
    { label: "GitHub", href: GITHUB_URL },
    { label: "LinkedIn", href: LINKEDIN_URL },
  ],
  profile:
    "Developer (React, Next.js, Angular, TypeScript, Node.js) and 3D artist for real-time assets (Blender, Substance Painter). Builds web and Android apps since 2020. Based in Sicily, works remotely. Engineering student at the University of Catania.",
  experience: [
    {
      role: "Front-end Developer (contract), Polaris Creative Studio",
      period: "2026 – present",
      points: [
        {
          text: "Building a large React application for a studio client, from component architecture to API integration.",
        },
        {
          text: "Built the Polaris training site in Next.js, Tailwind and GSAP from the studio's designs:",
          link: { label: "see it live", href: "https://polaristraining.filippodude.com/" },
        },
      ],
    },
    {
      role: "Freelance 3D Artist, real-time assets",
      period: "Jun 2025 – present",
      points: [
        {
          text: "Hard-surface props and tactical gear, modelled in Blender with PBR texturing in Substance Painter.",
        },
        { text: "Optimised low-poly models for real-time engines (Roblox)." },
        { text: "Models viewable in 3D in the", link: portfolio3d },
      ],
    },
    {
      role: "Junior Front-end Developer (apprenticeship), Nanotec S.r.l.",
      place: "Sant'Agata di Militello",
      period: "Oct 2025 – Jul 2026",
      points: [
        {
          text: "Top contributor to CDF, an Angular 19 dashboard for a wine-bottle traceability platform with IoT devices: about 170 of 416 commits and 17,500+ lines added.",
        },
        {
          text: "Built admin, producer and dealer pages: gateway management, user/dealer/producer lists with filters, CRUD modals, paginated tables and a digital product passport.",
        },
        { text: "Implemented dynamic multi-language support across all three dashboards." },
        {
          text: "Worked in a 6-person Git team with feature branches, Docker + Nginx builds and GitHub Actions CI; about 590 logged hours.",
        },
      ],
    },
    {
      role: "React & Telegram Bot Developer, freelance clients",
      period: "Mar 2025 – Feb 2026",
      points: [
        {
          text: "Built React web apps and Python Telegram bots / scrapers for international clients over 11 months.",
        },
      ],
    },
  ],
  projects: [
    {
      name: "SimpleClickAndUp",
      href: `${SITE_URL}/projects/simpleclickandup`,
      description:
        "Self-hosted project manager, installable as an app with push notifications, with an MCP server for AI agents",
      stack: "React, Node.js, Express, SQLite",
    },
    {
      name: "Sottovoce Ereader",
      description:
        "Android ebook and document reader, launching on Google Play (free + Plus)",
      stack: "Flutter, Android",
    },
    {
      name: "3D Portfolio",
      href: portfolio3d.href,
      description: "Real-time 3D viewers of game-ready models, part of filippodude.com",
      stack: "Next.js, React Three Fiber, Blender",
    },
    {
      name: "Widgets Crate",
      href: "https://widgetscrate.filippodude.com/download",
      description: "Android app for adding custom home screen widgets",
      stack: "Flutter, Kotlin (native widgets)",
    },
  ],
  skills: [
    {
      area: "Web",
      items:
        "TypeScript, React, Next.js, Angular, Node.js, Express, Tailwind, GSAP, Three.js",
    },
    { area: "Mobile", items: "Flutter / Dart, Kotlin (Android)" },
    {
      area: "Other code",
      items: "Python (automation, scraping, Telegram bots), Java, C (basic)",
    },
    {
      area: "3D",
      items:
        "Blender (hard-surface, character, rigging), Substance Painter (PBR), Roblox Studio (accessories, layered clothing)",
    },
    { area: "Tools", items: "Git, Docker, Android Studio, Photoshop" },
  ],
  education: {
    title: "Diploma, Istituto Tecnico Industriale (IT)",
    school: "ITI Torricelli – G. Tomasi di Lampedusa, Sant'Agata di Militello",
    period: "2021 – 2026",
    grade: "100/100",
  },
  languages:
    "Italian (native) · English (fluent, written and spoken) · Polish (good working knowledge)",
};
