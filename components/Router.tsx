"use client";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointer } from "react";
import { channels, me, targets } from "@/lib/data";

type Wire = { key: string; d: string; on: boolean };
type Offset = Record<string, { x: number; y: number }>;

/** The hero board: pick a skill and see it routed to the work that proves it. */
export function Router() {
  const [active, setActive] = useState("web");
  const [touched, setTouched] = useState(false);
  const [wires, setWires] = useState<Wire[]>([]);
  const [offset, setOffset] = useState<Offset>({});
  const board = useRef<HTMLDivElement>(null);
  const nodes = useRef<Record<string, HTMLElement | null>>({});
  const dragged = useRef(false);
  const channel = channels.find((c) => c.id === active)!;

  // Walk through the skills until the visitor picks one.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(
      () => setActive((id) => channels[(channels.findIndex((c) => c.id === id) + 1) % channels.length].id),
      4200,
    );
    return () => clearInterval(t);
  }, [touched]);

  const draw = useCallback(() => {
    const root = board.current?.getBoundingClientRect();
    if (!root) return;
    const box = (id: string) => nodes.current[id]?.getBoundingClientRect();
    const curve = (a: DOMRect, b: DOMRect) => {
      const x1 = a.right - root.left,
        y1 = a.top + a.height / 2 - root.top;
      const x2 = b.left - root.left,
        y2 = b.top + b.height / 2 - root.top;
      const bend = Math.max(40, (x2 - x1) / 2);
      return `M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`;
    };
    const next: Wire[] = [];
    const source = box("source");
    for (const c of channels) {
      const b = box(c.id);
      if (source && b) next.push({ key: c.id, d: curve(source, b), on: c.id === active });
    }
    const from = box(active);
    for (const t of targets) {
      const b = box(t.id);
      if (from && b && channel.targets.includes(t.id))
        next.push({ key: `${active}-${t.id}`, d: curve(from, b), on: true });
    }
    setWires(next.sort((a, b) => Number(a.on) - Number(b.on)));
  }, [active, channel]);

  useEffect(() => {
    // The observer reports once after layout, so the first draw never forces a reflow.
    const observer = new ResizeObserver(draw);
    if (board.current) observer.observe(board.current);
    document.fonts?.ready.then(() => requestAnimationFrame(draw));
    return () => observer.disconnect();
  }, [draw, offset]);

  // Mouse users can pull nodes around; touch screens keep normal scrolling.
  function drag(id: string) {
    return (start: ReactPointer<HTMLElement>) => {
      dragged.current = false;
      if (start.pointerType !== "mouse" || start.button !== 0) return;
      const origin = offset[id] ?? { x: 0, y: 0 };
      const move = (e: PointerEvent) => {
        const x = e.clientX - start.clientX,
          y = e.clientY - start.clientY;
        if (Math.abs(x) + Math.abs(y) > 4) dragged.current = true;
        if (dragged.current)
          setOffset((o) => ({ ...o, [id]: { x: origin.x + clamp(x), y: origin.y + clamp(y) } }));
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
  }
  const place = (id: string) => ({
    transform: `translate(${offset[id]?.x ?? 0}px, ${offset[id]?.y ?? 0}px)`,
  });
  const ref = (id: string) => (el: HTMLElement | null) => {
    nodes.current[id] = el;
  };

  return (
    <div className="router">
      <div className="board" ref={board}>
        <svg className="wires" aria-hidden="true">
          {wires.map((w) => (
            <g key={w.key} className={w.on ? "on" : ""}>
              <path d={w.d} className="track" />
              {w.on && <path d={w.d} className="packet" pathLength={100} />}
            </g>
          ))}
        </svg>
        <div className="source" ref={ref("source")} style={place("source")} onPointerDown={drag("source")}>
          <img src={me.photo.thumb} alt={me.name} width={200} height={200} draggable={false} />
          <span>
            <i className="dot" />
            {me.status}
          </span>
        </div>
        <div className="channels" role="group" aria-label="Choose a skill">
          {channels.map((c) => (
            <button
              key={c.id}
              ref={ref(c.id)}
              type="button"
              aria-pressed={c.id === active}
              onClick={() => {
                setActive(c.id);
                setTouched(true);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <ul className="targets">
          {targets.map((t) => {
            const on = channel.targets.includes(t.id);
            return (
              <li key={t.id} className={on ? "on" : ""}>
                <a
                  ref={ref(t.id)}
                  href={t.href}
                  style={place(t.id)}
                  draggable={false}
                  onPointerDown={drag(t.id)}
                  onClick={(e) => {
                    if (dragged.current) e.preventDefault();
                  }}
                >
                  <b>
                    {t.name}
                    {t.live && <em>Live</em>}
                  </b>
                  <small>{t.note}</small>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="proof" aria-live={touched ? "polite" : "off"}>
        {channel.proof}
      </p>
    </div>
  );
}

const clamp = (n: number) => Math.max(-90, Math.min(90, n));
