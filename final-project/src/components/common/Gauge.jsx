import React, { useEffect, useState } from "react";

export default function Gauge({ value, max = 60, label }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    let raf;
    const t0 = performance.now();
    const dur = 2200;
    const tick = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const start = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 900);
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, [value]);
  const angle = -90 + Math.min(n / max, 1) * 180;
  const arc = 251 * (1 - Math.min(n / max, 1));
  return (
    <div className="gauge" role="img" aria-label={`${value} ${label}`}>
      <svg viewBox="0 0 200 118">
        <path d="M20 100A80 80 0 0 1 180 100" className="gauge-track" />
        <path
          d="M20 100A80 80 0 0 1 180 100"
          className="gauge-fill"
          style={{ strokeDashoffset: arc }}
        />
        {Array.from({ length: 11 }, (_, i) => (
          <line
            key={i}
            x1="100"
            y1="14"
            x2="100"
            y2={i % 5 === 0 ? 24 : 19}
            className="gauge-tick"
            transform={`rotate(${-90 + i * 18} 100 100)`}
          />
        ))}
        <g
          className="gauge-needle"
          style={{ transform: `rotate(${angle}deg)` }}>
          <path d="M100 100 97 40 100 28 103 40Z" />
        </g>
        <circle cx="100" cy="100" r="7" className="gauge-hub" />
      </svg>
      <div className="gauge-read">
        <strong>{n}+</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
