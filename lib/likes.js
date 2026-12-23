"use client";

/**
 * Project likes.
 *
 * TODAY (no backend): each visitor's likes are stored in their own browser
 * (localStorage). One like per project per browser; clicking again removes it.
 * The count shown is therefore THIS BROWSER's like only (0 or 1). It is not a
 * shared total, and no fake global numbers are shown.
 *
 * LATER (shared counts): set NEXT_PUBLIC_LIKES_ENDPOINT to an API that
 *   GET  {endpoint}                      → { "slug": number, ... }   (global totals)
 *   POST {endpoint} { slug, liked: bool } → { "slug": number }         (new total)
 * When it is set, the cards show the global totals and every like/unlike is
 * sent to it. localStorage still remembers what this browser liked, so one
 * browser can't like the same project twice. (A real backend should also
 * de-duplicate server-side, e.g. by a hashed IP or a signed visitor ID.)
 */

import { useCallback, useEffect, useSyncExternalStore } from "react";

const KEY = "jz-project-likes";
const ENDPOINT = process.env.NEXT_PUBLIC_LIKES_ENDPOINT || "";

let liked = {}; // { slug: true }
let totals = null; // { slug: number } from the backend, or null
let loaded = false;
const listeners = new Set();
let snapshot = { liked, totals };

function emit() {
  snapshot = { liked, totals };
  listeners.forEach((l) => l());
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    liked = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
  } catch {
    liked = {};
  }
  emit();
  if (ENDPOINT) {
    fetch(ENDPOINT, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data === "object") {
          totals = data;
          emit();
        }
      })
      .catch(() => {});
  }
  // keep tabs in sync
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try {
      liked = JSON.parse(e.newValue || "{}") || {};
      emit();
    } catch {}
  });
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(liked));
  } catch {
    /* storage unavailable: the like still works for this visit */
  }
}

function toggle(slug) {
  const next = !liked[slug];
  liked = { ...liked };
  if (next) liked[slug] = true;
  else delete liked[slug];
  save();
  if (totals) totals = { ...totals, [slug]: Math.max(0, (totals[slug] || 0) + (next ? 1 : -1)) };
  emit();
  if (ENDPOINT) {
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, liked: next }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data[slug] === "number") {
          totals = { ...(totals || {}), [slug]: data[slug] };
          emit();
        }
      })
      .catch(() => {});
  }
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const serverSnapshot = { liked: {}, totals: null };

export function useLike(slug) {
  useEffect(load, []);
  const s = useSyncExternalStore(subscribe, () => snapshot, () => serverSnapshot);
  const isLiked = !!s.liked[slug];
  const shared = !!s.totals;
  const count = shared ? s.totals[slug] || 0 : isLiked ? 1 : 0;
  const onToggle = useCallback(() => toggle(slug), [slug]);
  return { liked: isLiked, count, shared, toggle: onToggle };
}
