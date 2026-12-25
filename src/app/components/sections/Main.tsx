"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";
import Timeline from "../Timeline";
import { CV_PATH } from "./Experience";
import { RoughEase, ExpoScaleEase, SlowMo } from "gsap/EasePack";

gsap.registerPlugin(
  RoughEase,
  ExpoScaleEase,
  SlowMo,
  CustomEase,
  CustomBounce,
  CustomWiggle,
);

const MainSection = ({
  skillsSectionRef,
  aboutmeRef,
}: {
  skillsSectionRef: React.Ref<HTMLElement | null>;
  aboutmeRef: React.Ref<HTMLElement | null>;
}) => {
  const titleBlurRef = useRef<HTMLHeadingElement | null>(null);
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<{ toggleVisibility: () => void } | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (titleBlurRef.current != null) {
      gsap.from(titleRef.current, {
        duration: 1,
        ease: CustomWiggle.create("myWiggle", {
          wiggles: 10,
          type: "easeInOut",
        }),
        opacity: 1,
      });
      gsap.from(titleBlurRef.current, {
        duration: 1,
        ease: CustomWiggle.create("myWiggle", {
          wiggles: 10,
          type: "easeInOut",
        }),
        color: "#FFFFFF",
      });
    }

    if (subtitleRef.current != null) {
      gsap.to(subtitleRef.current, {
        delay: 1,
        opacity: 1,
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const scrollToSkills = () => {
    if (
      skillsSectionRef &&
      typeof skillsSectionRef !== "function" &&
      skillsSectionRef.current
    ) {
      skillsSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAboutme = () => {
    if (aboutmeRef && typeof aboutmeRef !== "function" && aboutmeRef.current) {
      aboutmeRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showTimelineClick = () => {
    if (timelineRef.current != null) {
      timelineRef.current.toggleVisibility();
    }
  };

  return (
    <main
      ref={ref}
      className={`min-h-180 h-screen w-screen flex items-center justify-center flex-row relative gap-10`}
    >
      <div
        className={`h-fit z-10 px-10 xl:pl-0 transition-all duration-1000 ease-in-out motion-reduce:transition-none transform ${isVisible ? "translate-y-0" : "translate-y-10"}`}
      >
        <div className="relative">
          <span
            ref={titleRef}
            aria-hidden
            className="select-none absolute text-center sm:text-left text-7xl sm:text-8xl font-raleway-sans font-bold text-white blur-xs opacity-0"
          >
            Filippo Grochala
          </span>
          <h1
            ref={titleBlurRef}
            className="text-center sm:text-left text-7xl sm:text-8xl font-raleway-sans font-bold text-[#FFFFFF20]"
          >
            Filippo Grochala
          </h1>
        </div>
        <div className="mt-2 relative w-full flex flex-col items-center sm:items-start">
          <div ref={subtitleRef} className="relative opacity-50 ">
            <p aria-hidden className="absolute text-3xl w-80 sm:w-fit text-center sm:text-left sm:text-3xl opacity-70 font-sans text-white blur-xs select-none">
              Front-end Developer & 3D Artist
            </p>
            <p className="text-3xl w-80 sm:w-fit text-center sm:text-left sm:text-3xl opacity-70 font-sans text-white">
              Front-end Developer & 3D Artist
            </p>
          </div>
          <div>
            <p className="text-xl w-72 sm:w-fit text-center sm:text-left sm:text-xl mt-2 opacity-60 font-sans text-white">
              On this page you will find everything you need to know about
            </p>
            <p className="text-xl w-72 sm:w-fit text-center sm:text-left sm:text-xl font-sans text-white">
              <button
                onClick={scrollToAboutme}
                className="group cursor-pointer text-[#E49D53]"
              >
                me
                <div className="group-hover:w-full h-0.5 w-0 bg-[#E49D53] duration-100"></div>
              </button>
              <span className="opacity-80">, my </span>
              <button
                onClick={scrollToSkills}
                className="group cursor-pointer text-[#D87B26]"
              >
                coding skills
                <div className="group-hover:w-full h-0.5 w-0 bg-[#D87B26] duration-100"></div>
              </button>
              <span className="opacity-80">, and my </span>
              <Link
                href="/projects"
                className="group inline-block text-[#425173]"
              >
                projects
                <div className="group-hover:w-full h-0.5 w-0 bg-[#425173] duration-100"></div>
              </Link>
            </p>
          </div>
        </div>
        <div className="flex items-center flex-col sm:items-start">
          <div className="mt-4 min-w-fit relative flex flex-col md:flex-row items-center sm:items-start md:items-center gap-2">
            <div className="flex flex-col sm:flex-row gap-4 items-center bg-[#17192A] px-4 py-4 sm:py-4 peer-16 rounded-2xl justify-center h-fit sm:h-16 min-w-fit flex-shrink-0">
              <img
                className="h-10"
                src="https://skillicons.dev/icons?i=angular,react,nodejs,typescript"
                alt="Angular, React, Node.js, TypeScript"
              ></img>
              <div className="hidden sm:flex min-w-0.5 h-10 bg-white opacity-70" />
              <img
                className="h-10"
                src="https://skillicons.dev/icons?i=androidstudio,flutter,kotlin"
                alt="Android Studio, Flutter, Kotlin"
              ></img>
              <div className="hidden sm:flex min-w-0.5 h-10 bg-white opacity-70" />
              <img
                className="h-10"
                src="https://skillicons.dev/icons?i=git,docker"
                alt="Git, Docker"
              ></img>
            </div>
            <Image
              className="hidden md:flex"
              src="arrow1.svg"
              alt="Pointing Arrow"
              width={40}
              height={0}
            />
            <a
              href="https://t.me/FIlippodude"
              rel="me"
              className="relative mt-2 md:mt-0 flex items-center font-sans font-bold text-2xl bg-[#17192A] text-white px-4 h-16 rounded-2xl duration-200 hover:opacity-90 cursor-grab opacity-50"
            >
              SOCIALS
              <Image
                className="absolute -top-3 -right-3"
                src="lamp.svg"
                alt=""
                width={30}
                height={0}
              ></Image>
            </a>
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener"
              className="relative mt-2 md:mt-0 flex items-center font-sans font-bold text-2xl bg-[#17192A] text-white px-4 h-16 rounded-2xl duration-200 hover:opacity-90 opacity-50"
            >
              CV
              <Image
                className="absolute -top-3 -right-3"
                src="lamp.svg"
                alt=""
                width={30}
                height={0}
              ></Image>
            </a>
          </div>

          {/*<button
            onClick={showTimelineClick}
            className="xl:hidden relative mt-2 font-sans font-bold text-2xl bg-[#17192A] text-white px-4 h-16 rounded-2xl duration-200 hover:opacity-90 cursor-grab opacity-50"
          >
            SHOW TIMELINE
            <Image
              className="absolute -top-3 -right-3"
              src="lamp.svg"
              alt="Lamp"
              width={30}
              height={0}
            ></Image>
          </button>*/}
        </div>
      </div>

      {/* Timeline */}
      {/*<Timeline ref={timelineRef}/>*/}
    </main>
  );
};

export default MainSection;
