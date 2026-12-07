import Image from "next/image";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { LuGlobe, LuMail, LuPhone, LuMapPin  } from "react-icons/lu";
import { site, type SectionProps, type EstateFooterData } from "@/data";

const iconMap: Record<string, IconType> = {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  LuPhone,
  LuMail,
  LuGlobe,
  LuMapPin
};

export default function Footer({
  data = site.footer,
  className = "",
  contentClassName = "",
}: SectionProps<EstateFooterData>) {
  const {
    logo,
    description,
    columns,
    contactTitle,
    contacts,
    socials,
    copyright,
    href,
    label,
  } = data;

  const linkClass =
    "inline-block text-sm leading-relaxed text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-[#C6A15B]";
  const titleClass = "text-base font-semibold text-[#C6A15B] sm:text-lg";

  return (
    <footer className={`bg-[#0A1330] text-white ${className}`}>
      <div
        className={`mx-auto max-w-[1300px] xl:max-w-[1500px] px-5 sm:px-8 lg:px-12 ${contentClassName}`}
      >
        <div className="border-t border-white/10 py-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1.1fr_1fr_1fr] sm:gap-x-5 lg:grid-cols-[1.3fr_1fr_1.2fr_1.4fr] lg:gap-x-8">
            <div className="col-span-2 sm:col-span-1 lg:col-span-1">
              <a
                href="#home"
                aria-label={logo.alt}
                className="relative block h-20 w-[180px] overflow-hidden"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={1086}
                  height={625}
                  sizes="180px"
                  className="absolute bottom-0 left-0 h-20 w-auto max-w-none"
                />
              </a>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
                {description}
              </p>

              <div className="mt-5 flex items-center gap-2">
                {socials.map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="rounded-full border p-2 text-xl text-[#C6A15B]/80 transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:bg-[#C6A15B]/80 hover:text-[#0A1330]"
                    >
                      {Icon && <Icon aria-hidden="true" />}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-x-5 gap-y-8 sm:col-span-2 lg:contents">
              {columns.map((col) => (
                <div key={col.id}>
                  <h3 className={titleClass}>{col.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.id}>
                        <a href={l.href} className={linkClass}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <h3 className={titleClass}>{contactTitle}</h3>
              <ul className="mt-4 space-y-4">
                {contacts.map((c) => {
                  const Icon = iconMap[c.icon];
                  return (
                    <li key={c.id} className="flex items-start gap-3">
                      {Icon && (
                        <Icon
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-2xl text-[#C6A15B]"
                        />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-[#C6A15B]">
                          {c.label}
                        </p>
                        <div className="mt-1 space-y-1">
                          {c.lines.map((line) => (
                            <a
                              key={line}
                              href={c.href}
                              className={`${linkClass} block break-words`}
                            >
                              {line}
                            </a>
                          ))}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <p className="text-center text-sm text-white/60">
            {copyright}{" "}
            <a href={href} className="text-[#C6A15B]">
              {label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
