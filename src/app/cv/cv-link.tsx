"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CvActions from "./cv-actions";
import CvContent from "./cv-content";

// A normal link to /cv that opens the preview instead when it can, so it still
// works in a new tab and without JavaScript. The native dialog handles Esc and focus.
export default function CvLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (open) ref.current?.showModal();
  }, [open]);

  return (
    <>
      <Link
        href="/cv"
        className={className}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || location.pathname == "/cv") return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </Link>
      {open ? (
        <dialog
          ref={ref}
          aria-label="CV of Filippo Grochala"
          onClose={() => setOpen(false)}
          onClick={(e) => e.target == e.currentTarget && e.currentTarget.close()}
          className="m-auto w-[min(56rem,calc(100vw-1rem))] max-w-none h-[calc(100dvh-1rem)] sm:h-[90dvh] max-h-none flex flex-col rounded-2xl overflow-hidden bg-[#17192A] backdrop:bg-[#000000b3] pointer-events-auto"
        >
          <div className="flex items-center justify-between gap-2 p-3">
            <CvActions />
            <button
              type="button"
              aria-label="Close"
              onClick={() => ref.current?.close()}
              className="shrink-0 w-11 h-11 rounded-full bg-[#00000050] hover:bg-[#00000080] text-white text-xl font-black cursor-pointer duration-100"
            >
              ✕
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain">
            <CvContent />
          </div>
        </dialog>
      ) : null}
    </>
  );
}
