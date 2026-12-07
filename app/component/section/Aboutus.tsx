import Image from "next/image";
import type { IconType } from "react-icons";
import {
  LuBuilding2,
  LuGem,
  LuLeaf,
  LuShieldCheck,
} from "react-icons/lu";
import { site, type SectionProps, type EstateAboutData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const pointIcons: Record<string, IconType> = {
  LuBuilding2,
  LuGem,
  LuLeaf,
  LuShieldCheck,
};

export default function About({
  data = site.about,
  className = "",
  contentClassName = "",
}: SectionProps<EstateAboutData>) {
  const { badge, title, description, image, points } = data;

  return (
    <section
      id="about"
      className={`relative overflow-hidden bg-gradient-to-b from-[#F6F4EE] to-[#FBFAF6] pt-10 sm:pt-12 lg:pt-10 ${className}`}
    >
      {/* Cream block peeking out behind the image on the right edge */}
      <div className="absolute bottom-0 right-0 hidden h-[72%] w-20 bg-[#F6F2E8] sm:block lg:w-28 xl:w-40" />

      <div
        className={`relative mx-auto grid max-w-[1300px] xl:max-w-[1500px] gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 ${contentClassName}`}
      >
        {/* Text */}
        <div className="pb-0 lg:self-center lg:pb-8">
          <ScrollReveal direction="left" duration={800}>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6A15B]">
              {badge}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal leading-tight text-[#0A1330] sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#0A1330]/70 sm:text-[15px]">
              {description}
            </p>
          </ScrollReveal>
          <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5 sm:gap-x-8">
            {points.map((point, i) => {
              const Icon = pointIcons[point.icon];
              return (
                <ScrollReveal
                  key={point.id}
                  direction="left"
                  delay={120 + i * 90}
                >
                  <div className="flex group items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 text-3xl group-hover:text-[#b18026] text-[#C6A15B] sm:text-4xl"
                    />
                    <p className="font-serif text-sm group-hover:text-[#0A1330] leading-snug text-[#0A1330]/70 sm:text-base">
                      {point.title}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Image (sits flush with the bottom of the section on large screens) */}
        <ScrollReveal
          direction="right"
          duration={900}
          className="relative lg:self-end"
        >
          {/* Gold accent bar tucked behind the image */}
          <span className="absolute -top-8 left-[20%] z-0 h-16 w-6 bg-[#C6A15B] sm:-top-10 sm:h-20 sm:w-7" />

          <div className="group relative z-10 aspect-[16/10] overflow-hidden sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}