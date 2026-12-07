
"use client";

import { useEffect, useRef, useState } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuX,
  LuZoomIn,
} from "react-icons/lu";
import Image from "next/image";
import { site, type SectionProps, type EstateGalleryData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

export default function Gallery({
  data = site.gallery,
  className = "",
  contentClassName = "",
}: SectionProps<EstateGalleryData>) {
  const { badge, title, description, items } = data;
  const n = items.length;

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [pageCount, setPageCount] = useState(n);

  const sliderRef = useRef<HTMLDivElement>(null);

  const isOpen = lightboxIndex !== null && n > 0;
  const activeItem = isOpen ? items[lightboxIndex] : null;

  const openModal = (i: number) => {
    if (n === 0) return;
    setLightboxIndex(i);
  };

  const closeModal = () => setLightboxIndex(null);

  const showPrev = () => {
    if (lightboxIndex === null || n === 0) return;
    setLightboxIndex((prev) => (prev! - 1 + n) % n);
  };

  const showNext = () => {
    if (lightboxIndex === null || n === 0) return;
    setLightboxIndex((prev) => (prev! + 1) % n);
  };

  // Keep the pagination count stable while the slider moves between cards.
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = Array.from(slider.children) as HTMLElement[];
    if (!cards.length) return;

    const updatePageCount = () => {
      const styles = getComputedStyle(slider);
      const contentWidth =
        slider.clientWidth -
        parseFloat(styles.paddingLeft) -
        parseFloat(styles.paddingRight);
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(styles.columnGap) || 0;
      const visibleCount = Math.min(
        cards.length,
        Math.max(1, Math.ceil((contentWidth + gap) / (cardWidth + gap)))
      );

      setPageCount(Math.max(1, cards.length - visibleCount + 1));
    };

    const updateActiveSlide = () => {
      const sliderRect = slider.getBoundingClientRect();
      const styles = getComputedStyle(slider);
      const leftEdge = sliderRect.left + parseFloat(styles.paddingLeft);
      const rightEdge = sliderRect.right - parseFloat(styles.paddingRight);
      const visibleIndexes = cards.reduce<number[]>((visible, card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.right > leftEdge && rect.left < rightEdge) visible.push(index);
        return visible;
      }, []);

      let firstVisibleIndex = visibleIndexes[0] ?? 0;
      if (!visibleIndexes.length) {
        const sliderLeft = sliderRect.left;
        let closestDistance = Infinity;

        cards.forEach((card, index) => {
          const distance = Math.abs(card.getBoundingClientRect().left - sliderLeft);
          if (distance < closestDistance) {
            closestDistance = distance;
            firstVisibleIndex = index;
          }
        });
      }

      setActiveSlide(firstVisibleIndex);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateActiveSlide();
      });
    };

    slider.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      updatePageCount();
      onScroll();
    };
    window.addEventListener("resize", onResize);
    updatePageCount();
    updateActiveSlide();

    return () => {
      slider.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [n]);

  const goToSlide = (i: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.children[i] as HTMLElement;
    if (!card) return;

    const sliderRect = slider.getBoundingClientRect();
    const sliderStyle = getComputedStyle(slider);
    const contentLeft =
      sliderRect.left + parseFloat(sliderStyle.paddingLeft);

    slider.scrollTo({
      left:
        slider.scrollLeft +
        card.getBoundingClientRect().left -
        contentLeft,
      behavior: "smooth",
    });
  };

  // Lightbox keyboard controls
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev === null ? prev : (prev + 1) % n
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? prev : (prev - 1 + n) % n
        );
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, n]);

  // Desktop gallery tile
  const renderTile = (
    item: (typeof items)[number],
    originalIndex: number,
    heightClass: string
  ) => (
    <ScrollReveal
      key={item.id}
      delay={originalIndex * 80}
      className={heightClass}
    >
      <figure
        onClick={() => openModal(originalIndex)}
        className="group relative h-full w-full cursor-pointer overflow-hidden bg-[#0A1330]"
      >
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-[#0A1330]/0 p-4 transition-all duration-300 group-hover:bg-[#0A1330]/55 sm:p-5">
          <div className="flex justify-end">
            <span className="flex h-10 w-10 -translate-y-2 items-center justify-center rounded-full bg-white/95 text-[#0A1330] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <LuZoomIn className="text-lg" aria-hidden="true" />
            </span>
          </div>

          <figcaption className="translate-y-2 font-serif text-base leading-snug text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-lg">
            {item.title}
          </figcaption>
        </div>
      </figure>
    </ScrollReveal>
  );

  return (
    <section
      id="gallery"
      className={`bg-gradient-to-b from-[#F6F4EE] to-[#FBFAF6] pb-8 md:pb-12 ${className}`}
    >
      <div className="text-center">
        <ScrollReveal>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6A15B]">
            {badge}
          </p>

          <h2 className="mt-1 font-serif text-3xl font-normal leading-tight text-[#0A1330] sm:text-4xl lg:text-[2.6rem]">
            {title}
          </h2>

          <p className="mx-auto mt-1 max-w-[42rem] px-5 text-sm leading-relaxed text-[#0A1330]/70 sm:px-8 sm:text-[15px]">
            {description}
          </p>
        </ScrollReveal>
      </div>

      <div className={`mx-auto mt-8 max-w-[1200px]  ${contentClassName}`}>

        {/* Mobile and Tablet Slider */}
        <div className="lg:hidden">
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-8 mx-2"
          >
            {items.map((item, i) => (
              <ScrollReveal
                key={item.id}
                delay={i * 70}
                className="group relative w-[85%] flex-none cursor-pointer snap-start sm:w-[70%]"
              >
                <figure
                  onClick={() => openModal(i)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A1330] shadow-[0_8px_25px_rgba(10,19,48,0.12)]"
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 640px) 70vw, 85vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1330]/75 via-transparent to-transparent" />

                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0A1330] shadow-md">
                    <LuZoomIn className="text-lg" />
                  </div>

                  <figcaption className="absolute bottom-0 left-0 p-4 font-serif text-lg text-white sm:p-5 sm:text-xl">
                    {item.title}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>

          {/* Slider Dots */}
          {n > 1 && (
            <div className="mt-4 flex items-center justify-center gap-0">
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to gallery page ${i + 1}`}
                  aria-current={Math.min(activeSlide, pageCount - 1) === i}
                  onClick={() => goToSlide(i)}
                  className="group flex h-4 w-4 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      Math.min(activeSlide, pageCount - 1) === i
                        ? "w-6 bg-[#C6A15B]"
                        : "w-1.5 bg-[#0A1330]/20 group-hover:bg-[#C6A15B]/60"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Collage */}
        <div className="hidden grid-cols-3 gap-2 bg-white p-2 shadow-[0_14px_35px_rgba(10,19,48,0.08)] lg:grid">
          <div className="flex flex-col gap-2">
            {items.slice(0, 3).map((item, idx) =>
              renderTile(item, idx, "h-64 sm:h-64")
            )}
          </div>

          <div className="flex flex-col gap-2">
            {items.slice(3, 5).map((item, idx) =>
              renderTile(
                item,
                idx + 3,
                idx === 0 ? "h-80 sm:h-96" : "h-80 sm:h-96"
              )
            )}
          </div>

          <div className="flex flex-col gap-2">
            {items.slice(5, 8).map((item, idx) =>
              renderTile(item, idx + 5, "h-64 sm:h-64")
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1330]/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <button
            type="button"
            aria-label="Close popup"
            onClick={closeModal}
            className="fixed right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[#C6A15B] hover:bg-[#C6A15B] sm:right-6 sm:top-6"
          >
            <LuX className="text-xl" />
          </button>

          {n > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[#C6A15B] hover:bg-[#C6A15B] sm:left-6"
              >
                <LuChevronLeft className="text-xl" />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[#C6A15B] hover:bg-[#C6A15B] sm:right-6"
              >
                <LuChevronRight className="text-xl" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#0A1330] shadow-2xl"
          >
            <div className="relative flex aspect-[3/2] max-h-[70vh] w-full items-center justify-center overflow-hidden bg-black/40">
              <Image
                src={activeItem.image.src}
                alt={activeItem.image.alt}
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0A1330] px-5 py-4 text-white">
              <div>
                <h3 className="font-serif text-lg sm:text-xl">
                  {activeItem.title}
                </h3>

                {activeItem.image.alt && (
                  <p className="mt-0.5 text-xs text-white/70 sm:text-sm">
                    {activeItem.image.alt}
                  </p>
                )}
              </div>

              <span className="shrink-0 text-xs font-medium tracking-wider text-[#C6A15B]">
                {(lightboxIndex ?? 0) + 1} / {n}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
