"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Types and deletes each title in turn. Shows the first title statically for reduced motion. */
export default function Typewriter({ words, typeSpeed = 70, deleteSpeed = 40, hold = 1800 }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, reduce, typeSpeed, deleteSpeed, hold]);

  if (reduce) return <span className="typewriter">{words[0]}</span>;

  return (
    <span className="typewriter" aria-live="off">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typewriter__caret" aria-hidden="true" />
    </span>
  );
}
