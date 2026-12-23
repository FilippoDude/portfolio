"use client";
import { useRef } from "react";
import MainSection from "./components/sections/Main";
import SkillsSection from "./components/sections/Skills";
import ExperienceSection from "./components/sections/Experience";
import ContactsButtons from "./components/ContactsButtons";
import Laptop3d from "./components/Laptop3d";
import Link from "next/link";

const threeDProjects = [
  {
    name: "3D Portfolio",
    description: "Game props and gear, viewable in 3D.",
    link: "/3d",
  },
  {
    name: "3D Laptop",
    description: "Laptop modelled in Blender and animated with GSAP.",
    link: "/cool",
  },
  {
    name: "2D Platformer",
    description: "2D platformer built with React Three Fiber.",
    link: "/game",
  },
];

export default function Home() {
  const skillsSectionRef = useRef<HTMLDivElement | null>(null);
  const aboutmeSectionRef = useRef<HTMLDivElement | null>(null);
  return (
    <div className="min-h-screen max-w-screen overflow-hidden flex flex-col bg-[#0F101B]">
      <MainSection
        skillsSectionRef={skillsSectionRef}
        aboutmeRef={aboutmeSectionRef}
      ></MainSection>
      <SkillsSection externalRef={skillsSectionRef}></SkillsSection>
      <section className="relative w-full h-fit py-20 bg-[#0F101B] flex flex-col items-center px-10">
        <h1 className="font-raleway-sans text-5xl sm:text-6xl font-black text-white opacity-80">
          3D
        </h1>
        <p className="text-xl mt-2 opacity-60 font-sans text-white text-center">
          Small experiments made with Three.js, React Three Fiber and Blender.
        </p>
        <div className="mt-8 flex flex-col md:flex-row gap-4">
          {threeDProjects.map((project) => (
            <Link
              key={project.link}
              href={project.link}
              className="group w-80 bg-[#17192A] rounded-2xl px-6 py-6 flex flex-col gap-2 duration-200 hover:bg-[#425173d0]"
            >
              <p className="font-raleway-sans text-2xl font-bold text-white">
                {project.name}
              </p>
              <p className="font-sans text-white opacity-70">
                {project.description}
              </p>
              <div className="group-hover:w-full h-0.5 w-0 bg-[#E49D53] duration-100"></div>
            </Link>
          ))}
        </div>
      </section>
      <ExperienceSection />

      <section
        ref={aboutmeSectionRef}
        className="relative min-h-180 w-full h-fit md:h-screen overflow-hidden bg-[#17192A] flex flex-row items-center justify-center gap-120"
      >
        <div className="blur-[8px] w-full h-full absolute ">
          <Laptop3d />
        </div>
        <div className=" px-10 py-10 rounded-2xl flex flex-col w-225 z-10">
          <h1 className="font-raleway-sans text-6xl font-black text-white">
            About me
          </h1>
          <p className="text-xl mt-2 opacity-80 font-sans text-white">
            Hi, I&apos;m Filippo, a front-end developer based in Sicily. I work
            with Polaris Creative Studio, contribute to TachyonsLab and study
            Engineering at the University of Catania.
          </p>
          <div className="w-10/12 mt-2 h-0.5 bg-white opacity-60 rounded-2xl"></div>
          <p className="text-xl mt-2 opacity-80 font-sans text-white">
            I build web apps, Android apps and 3D models, and I&apos;ve worked
            with international clients on web and Telegram bot projects.
          </p>
          <div className="w-10/12 mt-2 h-0.5 bg-white opacity-60 rounded-2xl"></div>
          <p className="text-xl mt-2 opacity-80 font-sans text-white">
            I&apos;m available for freelance projects and part-time remote
            front-end work.
          </p>

          <div className="flex flex-row gap-4 items-center">
            <ContactsButtons></ContactsButtons>
          </div>
        </div>
      </section>
    </div>
  );
}
