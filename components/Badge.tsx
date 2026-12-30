"use client";
import { useEffect, useRef, useState } from "react";
import { me } from "@/lib/data";
import type { Badge as Scene } from "./badge/scene";

export function Badge() {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [failed, setFailed] = useState(false);
  const [night, setNight] = useState(false);

  useEffect(() => {
    let gone = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // three.js loads after the page text, so the first paint stays fast.
    import("./badge/scene")
      .then(({ createBadge }) => createBadge(stage.current!, () => setNight((n) => !n), calm))
      .then((badge) => {
        if (gone) badge.destroy();
        else scene.current = badge;
      })
      .catch(() => setFailed(true));
    return () => {
      gone = true;
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-night", night);
  }, [night]);

  return (
    <>
      <div className="stage" ref={stage} role="img" aria-label="Ehtesham Ali's ID badge hanging on a lanyard">
        {failed && <img src={me.photo.src} alt="" />}
      </div>
      {!failed && (
        <div className="controls">
          <span>Drag it, fling it, pull it down hard.</span>
          <button type="button" onClick={() => scene.current?.flip()}>
            Flip the badge
          </button>
          <button type="button" aria-pressed={night} onClick={() => setNight((n) => !n)}>
            Night mode
          </button>
        </div>
      )}
    </>
  );
}
