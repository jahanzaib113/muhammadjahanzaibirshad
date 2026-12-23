"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Split into their own chunks and loaded only after the page is idle,
// so decorative effects never compete with the hero for bandwidth or CPU.
const Particles = dynamic(() => import("./Effects").then((m) => m.Particles), { ssr: false });
const Cursor = dynamic(() => import("./Effects").then((m) => m.Cursor), { ssr: false });
const BackToTop = dynamic(() => import("./Effects").then((m) => m.BackToTop), { ssr: false });

export default function ClientEffects() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(go, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(go, 1200);
    return () => clearTimeout(t);
  }, []);
  if (!ready) return null;
  return (
    <>
      <Particles />
      <Cursor />
      <BackToTop />
    </>
  );
}
