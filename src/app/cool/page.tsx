'use client'
import Link from "next/link";
import Intro from "./components/sections/intro"
import Main from "./components/sections/main";
import { CoolPageProvider, useCoolPage } from "./hooks/coolPageContext";

const CoolerPortoflio = () => {
  return (
    <CoolPageProvider>
      <CoolerPortoflioContent />
    </CoolPageProvider>
  );
};

const CoolerPortoflioContent = () => {
  const { hasFinishedIntro } = useCoolPage();
  
  return (
    <div className="relative min-h-400 max-w-screen flex flex-col bg-[#0F101B]">
      <header className="absolute top-6 inset-x-0 z-20 px-14 text-center text-white">
        <h1 className="font-raleway-sans text-xl font-bold">
          3D laptop, modelled in Blender, animated with GSAP
        </h1>
        <p className="mt-1 flex justify-center gap-6 opacity-70">
          <Link href="/" className="underline underline-offset-4">
            ← Home
          </Link>
          <a
            href="https://github.com/FilippoDude/portfolio"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-4"
          >
            Source code
          </a>
        </p>
      </header>
      <Intro />
      {hasFinishedIntro ? (
        <Main/>
      ) : null}
    </div>
  );
};

export default CoolerPortoflio