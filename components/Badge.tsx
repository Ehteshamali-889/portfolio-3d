"use client";
import { useEffect, useRef, useState } from "react";
import { me } from "@/lib/data";
import type { Badge as Scene } from "./badge/scene";

// The 3D scene is big, so the page paints with a light picture of the badge first.
// The scene loads on the first touch, key or scroll, or a few seconds after the page settles.
const WAKE = ["pointerdown", "pointermove", "touchstart", "keydown", "wheel", "scroll"] as const;
const WAIT = 3500;

export function Badge() {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [night, setNight] = useState(false);

  useEffect(() => {
    let gone = false;
    let started = false;
    let timer = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stop = () => {
      clearTimeout(timer);
      window.removeEventListener("load", wait);
      for (const name of WAKE) window.removeEventListener(name, start);
    };
    const start = () => {
      if (started || gone) return;
      started = true;
      stop();
      import("./badge/scene")
        .then(({ createBadge }) => createBadge(stage.current!, () => setNight((n) => !n), calm))
        .then((badge) => {
          if (gone) return badge.destroy();
          scene.current = badge;
          setReady(true);
        })
        .catch(() => setFailed(true));
    };
    function wait() {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 2000 });
        else start();
      }, WAIT);
    }

    for (const name of WAKE) window.addEventListener(name, start, { once: true, passive: true });
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });

    return () => {
      gone = true;
      stop();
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
        {(!ready || failed) && (
          <img
            src={me.photo.poster}
            srcSet={`${me.photo.posterSmall} 280w, ${me.photo.poster} 512w`}
            sizes="280px"
            alt=""
            width={512}
            height={750}
            fetchPriority="high"
            decoding="async"
          />
        )}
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
