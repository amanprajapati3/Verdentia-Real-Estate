import Image from "next/image";
import { site, type SectionProps, type EstateBannerData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

export default function Banner({
  data = site.banner,
  className = "",
  contentClassName = "",
}: SectionProps<EstateBannerData>) {
  const { bgImage, eyebrow, title, description, ctaLabel, ctaHref } = data;

  return (
    <section
      id="home"
      className={`relative isolate flex min-h-[460px] items-end overflow-hidden sm:min-h-[520px] lg:min-h-[600px] lg:items-center ${className}`}
    >
      <Image
        src={bgImage.src}
        alt={bgImage.alt}
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-20 object-cover object-[30%_center] lg:object-center"
      />

      <div className="absolute inset-0 -z-10 bg-black/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A1330]/90 via-[#0A1330]/35 to-transparent lg:bg-gradient-to-r lg:from-[#0A1330]/65 lg:via-[#0A1330]/25 lg:to-transparent" />

      <div
        className={`mx-auto flex w-full max-w-[1300px] xl:max-w-[1500px] px-5 pb-12 pt-24 sm:px-8 lg:justify-start lg:px-12 lg:py-24 ${contentClassName}`}
      >
        <div className="w-full max-w-md lg:w-[44%] lg:max-w-none">
          <ScrollReveal direction="left" delay={100} duration={900}>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#E2C58D] sm:text-sm">
              {eyebrow}
            </p>
          </ScrollReveal>
          <ScrollReveal direction="left" delay={220} duration={900}>
            <h1 className="whitespace-pre-line font-serif text-4xl font-normal leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={340} duration={900}>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/90 sm:text-base">
              {description}
            </p>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={460} duration={900}>
            <a
              href={ctaHref}
              className="mt-6 inline-flex items-center rounded-md bg-[#C6A15B] px-7 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4b172] hover:shadow-xl"
            >
              {ctaLabel}
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}