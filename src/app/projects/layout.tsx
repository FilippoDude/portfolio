import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects · Filippo Grochala",
  description:
    "Web, mobile and 3D projects by Filippo Grochala: Copypaste, SimpleClickAndUp, Widgets Crate and more, with source code and live demos.",
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
