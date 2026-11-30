"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";

// Hover list with a cursor-following preview (ported from the shadcn "project-showcase" component to plain CSS).
export default function ProjectList() {
  const [on, setOn] = useState<number | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;
      if (card.current) card.current.style.transform = `translate3d(${pos.current.x + 20}px, ${pos.current.y - 100}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <ul className="plist" onPointerMove={(e) => { target.current = { x: e.clientX, y: e.clientY }; }}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} data-on={on === i} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)}>
              <span className="hl" />
              <span className="in">
                <span>
                  <h3><span className="u">{p.title}</span><span className="arrow" aria-hidden="true">↗</span></h3>
                  <p>{p.summary}</p>
                </span>
                <span className="cat">{p.category}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={card} className="preview" data-on={on !== null} aria-hidden="true">
        {projects.map((p, i) => (
          <div key={p.slug} className="layer" data-on={on === i} style={{ background: p.color, color: p.ink }}>
            <small>{p.category}</small>
            <strong>{p.title}</strong>
            <small>{p.stack.join(" / ")}</small>
          </div>
        ))}
      </div>
    </>
  );
}
