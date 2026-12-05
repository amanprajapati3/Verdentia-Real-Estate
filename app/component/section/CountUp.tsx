"use client";

import { useEffect, useState } from "react";

export default function CountUp({
  value,
  start,
}: {
  value: string;
  start: boolean;
}) {
  const match = value.match(/^(\D*?)([\d.,]+)(.*)$/);
  const target = match ? parseFloat(match[2].replace(/,/g, "")) : NaN;
  const decimals = match && match[2].includes(".") ? match[2].split(".")[1].length : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setN(target));
      return () => cancelAnimationFrame(frame);
    }

    let raf = 0;
    const t0 = performance.now();
    const duration = 1600;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);

  if (!match || Number.isNaN(target)) return <>{value}</>;
  return (
    <>
      {match[1]}
      {n.toFixed(decimals)}
      {match[3]}
    </>
  );
}
