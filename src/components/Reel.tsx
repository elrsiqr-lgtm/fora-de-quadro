"use client";

import { useRef } from "react";

// Rolo de filme da home: gira devagar o tempo todo e, com o mouse por cima,
// inclina em 3D seguindo o cursor. Com prefers-reduced-motion, fica parado.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Reel() {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-y * 28).toFixed(1)}deg`);
    el.style.setProperty("--tilt-y", `${(x * 28).toFixed(1)}deg`);
  }

  function onLeave() {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div className="reel" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden="true">
      <div className="reel-tilt">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="reel-spin" src={`${base}/images/ui/rolo.webp`} alt="" width={480} height={480} decoding="async" />
      </div>
    </div>
  );
}
