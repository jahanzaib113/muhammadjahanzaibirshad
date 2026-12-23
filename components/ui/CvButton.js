"use client";

import { LuDownload, LuFileText } from "react-icons/lu";
import { useTheme } from "@/components/ThemeProvider";
import { site } from "@/config/site";

/**
 * "Download CV" when /public/resume/jahanzaib-cv.pdf exists.
 * Otherwise it becomes "Request my CV" and opens the contact form with the
 * subject pre-filled — never a link to a file that doesn't exist.
 */
export default function CvButton({ className = "btn btn--ghost", short = false, onNavigate }) {
  const { cvAvailable } = useTheme();

  if (cvAvailable) {
    return (
      <a className={className} href={site.resumePath} download={site.resumeFileName}>
        <LuDownload aria-hidden="true" />
        <span>{short ? "CV" : "Download CV"}</span>
      </a>
    );
  }

  return (
    <a
      className={className}
      href="#contact"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("contact:prefill", { detail: { subject: "CV request" } })
        );
        onNavigate?.();
      }}
      title="My CV is available on request"
    >
      <LuFileText aria-hidden="true" />
      <span>{short ? "CV" : "Request my CV"}</span>
    </a>
  );
}
