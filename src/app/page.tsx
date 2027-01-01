"use client";
import { useRef } from "react";
import MainSection from "./components/sections/Main";
import SkillsSection from "./components/sections/Skills";
import ExperienceSection from "./components/sections/Experience";
import ContactsButtons from "./components/ContactsButtons";
import Laptop3d from "./components/Laptop3d";
import Link from "next/link";
import Image from "next/image";
import { cutoutOf, getModel, models } from "./3d/data";
import { BIO } from "./site";

// Cutout renders shown in the featured card; the last two are hidden on phones
const featuredModels = [
  "goc-tactical-mask-5001",
  "gym-bench-rack",
  "jmp-plate-carrier",
  "nox-tactical-helmet",
].map((slug) => getModel(slug)!);

const experiments = [
  {
    name: "3D Laptop",
    description: "Laptop modelled in Blender and animated with GSAP.",
    link: "/cool",
    image: "/coolPreview.webp",
  },
  {
    name: "2D Platformer",
    description: "2D platformer built with React Three Fiber.",
    link: "/game",
    image: "/gamePreview.webp",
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
        <h2 className="font-raleway-sans text-5xl sm:text-6xl font-black text-white opacity-80">
          3D
        </h2>
        <p className="text-xl mt-2 opacity-60 font-sans text-white text-center">
          Game-ready props and gear, plus web 3D experiments.
        </p>
        <Link
          href="/3d"
          className="group mt-8 w-full max-w-5xl bg-[#17192A] rounded-2xl overflow-hidden duration-200 hover:bg-[#293247]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-2 px-4 sm:px-8 py-4 bg-[radial-gradient(circle_at_50%_40%,#5a6d97,#293247_75%)]">
            {featuredModels.map((model, i) => (
              <Image
                key={model.slug}
                src={cutoutOf(model)}
                unoptimized
                alt={`${model.name}, ${model.variant}`}
                width={900}
                height={900}
                className={`w-full h-auto duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${i > 1 ? "hidden md:block" : ""}`}
              />
            ))}
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 px-6 sm:px-8 py-6">
            <div>
              <h3 className="font-raleway-sans text-3xl font-bold text-white">
                3D Portfolio
              </h3>
              <p className="mt-1 font-sans text-white opacity-70">
                Props and gear you can spin in 3D, right in the browser.
              </p>
              <ul className="mt-3 flex flex-wrap gap-2 font-sans text-sm text-white">
                {[`${models.length} models`, "PBR textures", "Optimised for real time"].map(
                  (fact) => (
                    <li key={fact} className="bg-[#00000050] px-2 py-1 rounded-md">
                      {fact}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <span className="shrink-0 text-center font-sans font-bold text-lg text-[#17192A] bg-[#E49D53] group-hover:bg-[#efb06d] duration-200 px-6 py-3 rounded-xl">
              Open 3D portfolio
            </span>
          </div>
        </Link>
        <h3 className="mt-10 w-full max-w-5xl font-raleway-sans text-2xl font-bold text-white opacity-80">
          Experiments
        </h3>
        <div className="mt-4 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-4">
          {experiments.map((project) => (
            <Link
              key={project.link}
              href={project.link}
              className="group flex items-center gap-4 bg-[#17192A] rounded-2xl p-3 duration-200 hover:bg-[#293247]"
            >
              <Image
                src={project.image}
                alt=""
                width={720}
                height={405}
                sizes="176px"
                className="w-32 sm:w-44 aspect-video object-cover rounded-lg"
              />
              <div>
                <h4 className="font-raleway-sans text-xl font-bold text-white">
                  {project.name}
                </h4>
                <p className="font-sans text-white opacity-70">
                  {project.description}
                </p>
              </div>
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
          <h2 className="font-raleway-sans text-6xl font-black text-white">
            About me
          </h2>
          <p className="text-xl mt-2 opacity-80 font-sans text-white">{BIO}</p>
          <div className="w-10/12 mt-2 h-0.5 bg-white opacity-60 rounded-2xl"></div>
          <p className="text-xl mt-2 opacity-80 font-sans text-white">
            I work with Polaris Creative Studio, contribute to TachyonsLab and
            have built web and Telegram bot projects for international clients.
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
