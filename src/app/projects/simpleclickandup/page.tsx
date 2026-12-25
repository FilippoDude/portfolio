import type { Metadata } from "next";
import Link from "next/link";
import ClickableImage from "@/app/components/ClickableImage";
import { projects } from "../data";
import { ProjectLinks, TechChips } from "../components/project-card";

const project = projects.find((p) => p.slug == "simple-click-and-up")!;

export const metadata: Metadata = {
  title: "SimpleClickAndUp case study · Filippo Grochala",
  description:
    "How Filippo Grochala built SimpleClickAndUp, a self-hosted task manager with boards, finances, files and an MCP endpoint for Claude. React, TypeScript, Express and SQLite.",
};

const facts = [
  { value: "1", label: "Docker container to host it" },
  { value: "84", label: "automated tests" },
  { value: "5", label: "views: list, board, calendar, finance, files" },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-raleway-sans text-3xl font-black text-white">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-3 text-lg text-white opacity-80">
        {children}
      </div>
    </section>
  );
}

export default function SimpleClickAndUpPage() {
  return (
    <main className="min-h-screen bg-[#0F101B] px-14 sm:px-16 pt-24 pb-20">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="text-white opacity-70 hover:opacity-100 underline underline-offset-4"
        >
          ← All projects
        </Link>
        <h1 className="mt-6 font-raleway-sans text-[1.7rem] sm:text-6xl font-black text-white">
          {project.name}
        </h1>
        <p className="mt-2 mb-5 text-xl text-white opacity-70">
          {project.tagline}
        </p>
        <TechChips tech={project.tech} />
        <div className="mt-4">
          <ProjectLinks project={{ ...project, caseStudy: undefined }} />
        </div>

        <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col-reverse justify-end rounded-2xl bg-[#17192A] p-5"
            >
              <dt className="text-white opacity-70">{fact.label}</dt>
              <dd className="font-raleway-sans text-4xl font-black text-[#E49D53]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <Section title="The problem">
          <p>
            Big task managers come with locked features, upsell prompts and
            storage rules that are hard to follow. A small group that trusts
            each other needs much less: spaces, tasks, a few ways to look at
            them, and its own data on its own server.
          </p>
        </Section>

        <Section title="What I built">
          <p>{project.description}</p>
          <ul className="flex flex-col gap-1">
            {project.highlights!.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span className="text-[#E49D53]">•</span>
                {highlight}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="How it works">
          <p>
            The front end is React with Vite. The API is Express in TypeScript,
            which Node 24 runs directly, so the backend has no build step.
            Everything is stored in one SQLite file, including uploads, which
            keeps backups and storage limits simple.
          </p>
          <p>
            Claude connects through an MCP endpoint with a personal token. It
            goes through the same validation and access checks as the app, so
            it only sees the spaces that person belongs to.
          </p>
        </Section>

        <Section title="Screenshots">
          <p>The data in these is made up.</p>
        </Section>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {project.gallery!.map((image) => (
            <ClickableImage
              key={image.src}
              src={image.src}
              alt={image.alt}
              customCss="w-full rounded-lg"
            />
          ))}
        </div>
      </article>
    </main>
  );
}
