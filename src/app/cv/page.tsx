import type { Metadata } from "next";
import CvActions from "./cv-actions";
import CvContent from "./cv-content";

export const metadata: Metadata = {
  title: "CV · Filippo Grochala, Full-stack Developer & 3D Artist",
  description:
    "CV of Filippo Grochala: experience with React, Next.js and Angular, 3D work in Blender, selected projects, skills and education. Read it here or download the PDF.",
};

export default function CvPage() {
  return (
    <main className="min-h-screen bg-[#0F101B] print:bg-white pl-5 pr-3 sm:pl-3 py-6 print:p-0">
      <div className="mx-auto max-w-4xl print:max-w-none">
        <div className="mb-4 pl-8 sm:pl-10 print:hidden">
          <CvActions />
        </div>
        <div className="rounded-2xl overflow-hidden print:rounded-none print:overflow-visible">
          <CvContent />
        </div>
      </div>
    </main>
  );
}
