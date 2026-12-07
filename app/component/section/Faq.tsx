"use client";

import Image from "next/image";
import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { site, type SectionProps, type EstateFaqData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

export default function Faq({
  data = site.faq,
  className = "",
  contentClassName = "",
}: SectionProps<EstateFaqData>) {
  const { badge, title, description, image, items } = data;
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className={`overflow-hidden bg-[#F6F2E8] py-14 sm:py-16 lg:py-20 ${className}`}
    >
      <div
        className={`mx-auto grid max-w-[1300px] items-stretch gap-10 px-5 sm:px-8 md:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-12 xl:max-w-[1500px] ${contentClassName}`}
      >
        {/* Left Column: Flex column on desktop so the image container fills remaining height */}
        <div className="lg:flex lg:flex-col">
          <ScrollReveal direction="left">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6A15B]">
              {badge}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#0A1330] sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#0A1330]/70 sm:text-[15px]">
              {description}
            </p>
          </ScrollReveal>

          <ScrollReveal
            direction="left"
            delay={120}
            className="mt-8 lg:flex lg:flex-1 lg:flex-col"
          >
            <div className="group relative lg:flex-1">
              <span className="absolute -top-4 left-8 z-0 h-10 w-5 bg-[#C6A15B]" />
              <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-sm shadow-[0_18px_50px_rgba(10,19,48,0.12)] sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1330]/25 via-transparent to-transparent" />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: FAQ Accordion */}
        <ScrollReveal direction="right" duration={900}>
          <div className="space-y-3">
            {items.map((item) => {
              const isOpen = active === item.id;
              return (
                <div
                  key={item.id}
                  className={`group overflow-hidden rounded-md border transition-all duration-300 ${
                    isOpen
                      ? "border-[#C6A15B]/50 bg-white shadow-[0_10px_30px_rgba(10,19,48,0.06)]"
                      : "border-[#0A1330]/10 bg-white/60 hover:-translate-y-0.5 hover:border-[#C6A15B]/50 hover:bg-[#FCF8EF] hover:shadow-md"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    onClick={() => setActive(isOpen ? null : item.id)}
                    className="flex w-full  cursor-pointer items-center gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span
                      className={`flex-1 font-serif  text-base leading-snug transition-colors duration-300 sm:text-[1.05rem] ${
                        isOpen
                          ? "text-[#0A1330] "
                          : "text-[#0A1330]/85 group-hover:text-[#0A1330]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-[#C6A15B] bg-[#C6A15B] text-white"
                          : "border-[#C6A15B]/40 bg-[#FBF7EF] text-[#C6A15B] group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-white"
                      }`}
                    >
                      <FaPlus
                        className={`text-xs transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
                      />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#C6A15B]/20 px-5 pb-5 pt-4 sm:px-6">
                        <p className="max-w-2xl text-sm leading-relaxed text-[#0A1330]/70 sm:text-[15px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}