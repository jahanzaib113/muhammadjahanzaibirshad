"use client";

import { AnimatePresence, m } from "framer-motion";
import { useLike } from "@/lib/likes";

const burst = [0, 45, 90, 135, 180, 225, 270, 315];

export default function LikeButton({ slug, name, size = "md" }) {
  const { liked, count, shared, toggle } = useLike(slug);
  const label = liked ? `Unlike ${name}` : `Like ${name}`;

  return (
    <button
      type="button"
      className={`like like--${size} ${liked ? "is-liked" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        toggle();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      aria-pressed={liked}
      aria-label={label}
      title={shared ? label : `${label} (saved in this browser)`}
    >
      <span className="like__icon">
        <m.svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          animate={liked ? { scale: [1, 1.35, 0.92, 1] } : { scale: [1, 0.85, 1] }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <path d="M12 20.6s-7.6-4.6-9.4-9.3C1.3 7.9 3.4 4.4 6.9 4.4c2 0 3.4 1.1 4.1 2.3.7-1.2 2.1-2.3 4.1-2.3 3.5 0 5.6 3.5 4.3 6.9-1.8 4.7-9.4 9.3-9.4 9.3Z" />
        </m.svg>
        <AnimatePresence>
          {liked && (
            <m.span className="like__burst" key="burst" initial={{ opacity: 1 }} animate={{ opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
              {burst.map((deg) => (
                <m.i
                  key={deg}
                  style={{ rotate: deg }}
                  initial={{ scaleY: 0.2, y: 0 }}
                  animate={{ scaleY: [0.2, 1, 0.2], y: -14 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              ))}
            </m.span>
          )}
        </AnimatePresence>
      </span>
      <span className="like__count" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={count}
            initial={{ y: liked ? 10 : -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: liked ? -10 : 10, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {count}
          </m.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
