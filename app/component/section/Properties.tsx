import Image from "next/image";
import { site, type SectionProps, type EstatePropertiesData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

export default function Properties({
  data = site.properties,
  className = "",
  contentClassName = "",
}: SectionProps<EstatePropertiesData>) {
  const { badge, title, description, properties } = data;

  return (
    <section
      id="properties"
      className={`bg-gradient-to-b from-white via-[#FBFAF6] to-[#F6F4EE] py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div className="text-center">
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
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {properties.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 100}>
              <a
                href={p.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#0A1330] shadow-[0_10px_30px_rgba(10,19,48,0.18)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(10,19,48,0.32)] lg:aspect-[4/3.1]"
              >
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />

              {/* Readability gradient, deepens on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1330]/90 via-[#0A1330]/15 to-transparent transition-opacity duration-500 group-hover:from-[#0A1330]/95" />

              {/* Gold frame that fades in on hover */}
              <span className="pointer-events-none absolute inset-2 rounded-xl border border-[#C6A15B]/0 transition-colors duration-500 group-hover:border-[#C6A15B]/70" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-serif text-lg leading-snug text-[#F1E6CC] transition-transform duration-500 group-hover:-translate-y-1 sm:text-xl">
                  {p.title}
                </h3>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C6A15B] transition-transform duration-500 group-hover:-translate-y-1">
                  {p.subtitle}
                </p>
                <span className="mt-3 block h-px w-0 bg-[#C6A15B] transition-all duration-500 group-hover:w-14" />
              </div>
            </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}