"use client";
import { useCopyEmail } from "../3d/components/copy-email";
import { CV_PATH } from "./data";

const button =
  "font-sans font-bold px-4 min-h-11 inline-flex items-center rounded-xl duration-200 cursor-pointer";

export default function CvActions() {
  const { status, copy } = useCopyEmail();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={CV_PATH}
        download
        className={`${button} bg-[#E49D53] hover:bg-[#efb06d] text-[#0F101B]`}
      >
        Download PDF
      </a>
      <button
        type="button"
        onClick={copy}
        className={`${button} bg-[#293247] hover:bg-[#425173] text-white`}
      >
        <span role="status">
          {status == "copied" ? "Copied" : status == "failed" ? "Couldn't copy" : "Copy email"}
        </span>
      </button>
    </div>
  );
}
