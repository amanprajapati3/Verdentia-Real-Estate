"use client";

import Image from "next/image";
import { useRef, useState, type TouchEvent } from "react";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa6";
import { site, type SectionProps, type EstateTestimonialData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const SWIPE_THRESHOLD = 50;

export default function Testimonial({
  data = site.testimonial,
  className = "",
  contentClassName = "",
}: SectionProps<EstateTestimonialData>) {
  const { badge, title, description, testimonials } = data;
  const [active, setActive] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchCurrentX = useRef<number | null>(null);
  const touchCurrentY = useRef<number | null>(null);

  const isFirst = active === 0;
  const isLast = active === testimonials.length - 1;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (testimonials.length <= 1) return;
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchCurrentX.current = touch.clientX;
    touchCurrentY.current = touch.clientY;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.touches[0];
    touchCurrentX.current = touch.clientX;
    touchCurrentY.current = touch.clientY;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null ||
      touchCurrentX.current === null ||
      touchCurrentY.current === null
    ) {
      return;
    }

    const deltaX = touchCurrentX.current - touchStartX.current;
    const deltaY = touchCurrentY.current - touchStartY.current;

    // Only trigger horizontal swipe when horizontal movement is deliberate and exceeds vertical scroll
    if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        // Swipe left -> next testimonial
        setActive((prev) => Math.min(testimonials.length - 1, prev + 1));
      } else {
        // Swipe right -> previous testimonial
        setActive((prev) => Math.max(0, prev - 1));
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchCurrentX.current = null;
    touchCurrentY.current = null;
  };

  return (
    <section
      id="testimonials"
      className={`bg-gradient-to-b from-[#faf9f5] to-[#FBFAF6] pb-8 md:pb-12 ${className}`}
    >
      <div className={`mx-auto max-w-[900px] px-5 text-center sm:px-8 ${contentClassName}`}>
        <ScrollReveal>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6A15B]">
            {badge}
          </p>

          <h2 className="mt-1 font-serif text-3xl font-normal leading-tight text-[#0A1330] sm:text-4xl lg:text-[2.6rem]">
            {title}
          </h2>

          <p className="mx-auto mt-1 max-w-[42rem] text-sm leading-relaxed text-[#0A1330]/70 sm:text-[15px]">
            {description}
          </p>
        </ScrollReveal>

        {testimonials.length > 1 && (
          <div className="mt-7 flex justify-end gap-2.5">
            <button
              type="button"
              aria-label="Previous testimonial"
              disabled={isFirst}
              onClick={() => setActive((prev) => Math.max(0, prev - 1))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A15B]/40 bg-white/60 text-[#0A1330] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B] hover:bg-[#0A1330] hover:text-white hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0 disabled:hover:border-[#C6A15B]/40 disabled:hover:bg-white/60 disabled:hover:text-[#0A1330] disabled:hover:shadow-none"
            >
              <FaArrowLeft className="text-xs" />
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              disabled={isLast}
              onClick={() => setActive((prev) => Math.min(testimonials.length - 1, prev + 1))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A15B]/40 bg-white/60 text-[#0A1330] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B] hover:bg-[#0A1330] hover:text-white hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0 disabled:hover:border-[#C6A15B]/40 disabled:hover:bg-white/60 disabled:hover:text-[#0A1330] disabled:hover:shadow-none"
            >
              <FaArrowRight className="text-xs" />
            </button>
          </div>
        )}

        <ScrollReveal>
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="mt-5 py-5 mb-7 bg-[#fcf3e2] shadow-2xl rounded-xl grid touch-pan-y select-none"
          >
            {testimonials.map((t, i) => {
              const isActive = i === active;

              return (
                <figure
                  key={t.id}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 flex flex-col items-center transition-all duration-700 ease-out ${isActive ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
                >
                  {t.photo ? (
                    <Image
                      src={t.photo}
                      alt={t.name}
                      width={320}
                      height={320}
                      sizes="80px"
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-[#C6A15B] ring-offset-2 ring-offset-[#F1EFE8] sm:h-20 sm:w-20"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0A1330] font-serif text-xl text-[#C6A15B] ring-2 ring-[#C6A15B] ring-offset-2 ring-offset-[#F1EFE8] sm:h-16 sm:w-16">
                      {t.name.charAt(0)}
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <FaStar
                        key={starIndex}
                        className={`text-sm transition-transform duration-300 hover:scale-125 sm:text-base ${starIndex < (t.rating ?? 5) ? "text-[#C6A15B]" : "text-[#0A1330]/15"}`}
                      />
                    ))}
                  </div>

                  <blockquote className="mt-2 md:min-h-[160px] font-serif text-2xl leading-snug text-[#0A1330] sm:text-3xl lg:text-4xl">
                    “{t.quote}”
                  </blockquote>

                  <figcaption className="mt-3">
                    <p className="text-base font-bold text-[#0A1330]">
                      {t.name}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-500">{t.role}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </ScrollReveal>

        {testimonials.length > 1 && (
          <div className="mt-0 flex items-center justify-center gap-2.5">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={`group relative h-2 rounded-full transition-all duration-500 ease-out ${i === active ? "w-9 bg-[#C6A15B] shadow-[0_2px_8px_rgba(198,161,91,0.35)]" : "w-2 bg-[#0A1330]/20 hover:w-5 hover:bg-[#C6A15B]/70"}`}
              >
                {i === active && (
                  <span className="absolute inset-0 rounded-full bg-white/25" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}