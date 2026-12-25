import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2D Platformer · Filippo Grochala",
  description:
    "A small 2D platformer that runs in the browser, built with React Three Fiber by Filippo Grochala. Press space or click to jump.",
};

export default function GameLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
