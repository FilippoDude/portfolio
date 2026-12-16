"use client";

import { useEffect, useRef, useState } from "react";
import { TechChips } from "../../projects/components/project-card";

export const CV_PATH = "/Filippo_Grochala_CV.pdf";

type Experience = {
  role: string;
  company: string;
  place: string;
  period: string;
  current?: boolean;
  points: string[];
  tech: string[];
  link?: string;
};

const experiences: Experience[] = [
  {
    role: "Front-end Developer (contract)",
    company: "Polaris Creative Studio",
    place: "Remote",
    period: "2026 – Present",
    current: true,
    points: [
      "Building a large React application for a studio client, from component architecture to API integration.",
      "Built the Polaris training site from the studio's designs.",
    ],
    tech: ["React", "TypeScript", "Next.js", "Tailwind", "GSAP"],
    link: "https://polaristraining.filippodude.com",
  },
  {
    role: "Full-stack Contributor (volunteer)",
    company: "TachyonsLab",
    place: "Remote",
    period: "Nov 2026 – Present",
    current: true,
    points: [
      "Helping build the web MVP of an educational platform with adaptive questions and mastery tracking.",
    ],
    tech: ["React", "Ionic", "TypeScript"],
  },
  {
    role: "3D Artist & UGC Creator",
    company: "Roblox (independent)",
    place: "Remote",
    period: "Jun 2025 – Present",
    current: true,
    points: [
      "Designed, modelled, textured and published 28 avatar accessories: helmets, masks, armour, bags and layered clothing.",
      "Low-poly, game-ready meshes with PBR textures; 2,800+ sales and 530+ favorites.",
    ],
    tech: ["Blender", "Substance Painter", "Roblox Studio"],
    link: "/3d",
  },
  {
    role: "Junior Front-end Developer (apprenticeship)",
    company: "Nanotec S.r.l.",
    place: "Sant'Agata di Militello",
    period: "Oct 2025 – Jul 2026",
    points: [
      "Top contributor to an Angular dashboard for a wine-bottle traceability platform with IoT devices: about 170 of 416 commits.",
      "Built admin, producer and dealer pages, gateway management, filtered lists, CRUD modals and a digital product passport.",
      "Added dynamic multi-language support across all three dashboards, in a 6-person team with Docker and CI.",
    ],
    tech: ["Angular", "TypeScript", "RxJS", "Tailwind", "Docker"],
  },
  {
    role: "Freelance Web & Bot Developer",
    company: "Fiverr and private clients",
    place: "Remote",
    period: "Mar 2025 – Feb 2026",
    points: [
      "Built React web apps, Python Telegram bots and scrapers for international clients.",
    ],
    tech: ["React", "Python", "Telegram API"],
  },
  {
    role: "Diploma in IT, 100/100",
    company: "ITI Torricelli – G. Tomasi di Lampedusa",
    place: "Sant'Agata di Militello",
    period: "2021 – 2026",
    points: [],
    tech: [],
  },
];

const ExperienceSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="experience"
      className="relative w-full h-fit py-20 bg-[#131522] flex flex-col items-center px-4 sm:px-10"
    >
      <h1 className="font-raleway-sans text-5xl sm:text-6xl font-black text-white opacity-80">
        Experience
      </h1>
      <p className="text-xl mt-2 opacity-60 font-sans text-white text-center">
        Where I&apos;ve worked and what I&apos;ve built there.
      </p>
      <a
        href={CV_PATH}
        target="_blank"
        rel="noopener"
        className="mt-6 font-sans font-bold text-lg bg-[#E49D53] hover:bg-[#D87B26] text-[#0F101B] px-5 py-3 rounded-2xl duration-200"
      >
        Download CV
      </a>
      <ol className="relative mt-10 w-full max-w-200 border-l-2 border-[#ffffff20] ml-3 sm:ml-0">
        {experiences.map((exp, i) => (
          <li
            key={exp.company}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={`relative pl-6 sm:pl-8 pb-8 last:pb-0 duration-500 transition-all ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span
              className={`absolute -left-2.25 top-6 w-4 h-4 rounded-full border-2 border-[#131522] ${exp.current ? "bg-[#E49D53]" : "bg-[#425173]"}`}
            />
            <div className="rounded-2xl bg-[#17192A] border border-[#ffffff10] hover:border-[#E49D5360] duration-200 px-6 py-5 flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div>
                  <h2 className="font-raleway-sans font-bold text-white text-xl sm:text-2xl">
                    {exp.role}
                  </h2>
                  <p className="text-white opacity-70">
                    {exp.link ? (
                      <a
                        href={exp.link}
                        target={exp.link.startsWith("/") ? undefined : "_blank"}
                        rel="noreferrer"
                        className="underline underline-offset-4 hover:text-[#E49D53] duration-100"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                    <span className="opacity-60"> · {exp.place}</span>
                  </p>
                </div>
                <span
                  className={`shrink-0 text-sm font-bold ${exp.current ? "text-[#E49D53]" : "text-white opacity-50"}`}
                >
                  {exp.period}
                </span>
              </div>
              {exp.points.length > 0 ? (
                <ul className="list-disc pl-5 flex flex-col gap-1 text-white opacity-75">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              {exp.tech.length > 0 ? <TechChips tech={exp.tech} /> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ExperienceSection;
