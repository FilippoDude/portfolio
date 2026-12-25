import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D Laptop · Filippo Grochala",
  description:
    "An interactive 3D laptop modelled in Blender and animated on scroll with GSAP and React Three Fiber, by Filippo Grochala.",
};

export default function CoolLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
