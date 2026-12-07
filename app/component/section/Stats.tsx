"use client";

import { useEffect, useRef, useState } from "react";
import { site, type SectionProps, type EstateStatsData } from "@/data";
import CountUp from "./CountUp";
import ScrollReveal from "../common/ScrollReveal";

export default function Stats({
  data = site.stats,
  className = "",
  contentClassName = "",
}: SectionProps<EstateStatsData>) {
  const { badge, title, stats } = data;
  const ref = useRef<HTMLElement>(null);
  const [start, setStart] = useState(false);

  // Start counting once the section scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="stats"
      className={`bg-gradient-to-b from-[#F6F4EE] to-[#FBFAF6] pb-8 md:pb-12${className}`}
    >
      <div
        className={`mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div className="text-center">
          <ScrollReveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6A15B]">
              {badge}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal leading-tight text-[#0A1330] sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-y-0">
          {stats.map((s, i) => (
            <ScrollReveal
              key={s.id}
              delay={i * 100}
              className="group border-[#0A1330]/15 px-3 text-center max-lg:odd:border-l-0 max-lg:even:border-l lg:border-l lg:first:border-l-0"
            >
              <p
                className="font-serif text-4xl font-normal text-[#B89B66] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-[#C6A15B] sm:text-5xl lg:text-6xl"
                aria-label={s.value}
              >
                <CountUp value={s.value} start={start} />
              </p>
              <p className="mx-auto mt-3 max-w-[9rem] font-serif text-base leading-snug text-[#0A1330] sm:text-lg lg:text-xl">
                {s.label}
              </p>
              <span className="mx-auto mt-4 block h-px w-0 bg-[#C6A15B] transition-all duration-500 group-hover:w-12" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}