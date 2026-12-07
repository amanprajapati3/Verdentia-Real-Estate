"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { site, type SectionProps, type EstateHeaderData } from "@/data";

export default function Navbar({
  data = site.navbar,
  className = "",
  contentClassName = "",
}: SectionProps<EstateHeaderData>) {
  const { logo, navItems } = data;
  const [active, setActive] = useState<string | undefined>(navItems[0]?.id);
  const [open, setOpen] = useState(false);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Scroll-spy: keep the current navigation item in sync while scrolling.
  useEffect(() => {
    const targets = navItems
      .filter((i) => i.href.startsWith("#") && i.href.length > 1)
      .map((i) => ({ id: i.id, el: document.querySelector(i.href) }))
      .filter((t): t is { id: string; el: Element } => !!t.el);
    if (!targets.length) return;

    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.28;
      let current = targets[0].id;

      targets.forEach((target) => {
        const top = (target.el as HTMLElement).getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = target.id;
      });

      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [navItems]);

  // Measure the active desktop link and move one shared underline smoothly.
  useEffect(() => {
    const updateUnderline = () => {
      const nav = navRef.current;
      const link = active ? linkRefs.current[active] : null;
      if (!nav || !link) return;

      const navBox = nav.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      setUnderline({
        left: linkBox.left - navBox.left,
        width: linkBox.width,
      });
    };

    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    return () => window.removeEventListener("resize", updateUnderline);
  }, [active, navItems]);

  // Lock page scroll + close on Escape while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the drawer if the screen grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-white/5 bg-[#0A1330]/95 backdrop-blur ${className}`}
      >
        <div
          className={`mx-auto flex h-16 max-w-[1300px] xl:max-w-[1500px] items-center justify-between gap-6 px-5 sm:px-8 md:h-24 lg:px-12 ${contentClassName}`}
        >
          <a
            href={navItems[0]?.href ?? "#"}
            onClick={() => {
              setActive(navItems[0]?.id);
              setOpen(false);
            }}
            className="shrink-0"
          >
            <span className="relative block h-14 w-[100px] overflow-hidden sm:h-18 sm:w-[120px] lg:h-[68px] lg:w-[120px]">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={1086}
                height={625}
                sizes="120px"
                className="absolute bottom-0 left-0 h-auto w-full max-w-none"
              />
            </span>
          </a>

          {/* Desktop links */}
          <nav
            ref={navRef}
            className="relative hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  onClick={() => {
                    setActive(item.id);
                    setOpen(false);
                  }}
                  className={`relative py-3 text-[17px]  tracking-wide transition-colors duration-300 hover:text-[#C6A15B] ${
                    isActive ? "text-white" : "text-white/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 h-px bg-[#C6A15B] transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: underline.left, width: underline.width }}
            />
          </nav>

          {/* Hamburger (mobile / tablet) */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-4xl text-[#C6A15B] transition hover:bg-white/5 lg:hidden"
          >
            <LuMenu />
          </button>
        </div>
      </header>

      {/* Backdrop (outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer that slides in from the left */}
      <aside
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[82%] max-w-sm flex-col bg-[#0A1330] shadow-[10px_0_40px_rgba(0,0,0,0.5)] transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <span className="relative block h-14 w-[100px] overflow-hidden">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={1086}
              height={625}
              sizes="120px"
              className="absolute bottom-0 left-0 h-auto w-full max-w-none"
            />
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-2xl text-[#C6A15B] transition hover:bg-white/5"
          >
            <LuX />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-6">
          {navItems.map((item, i) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActive(item.id);
                  setOpen(false);
                }}
                style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
                className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-base font-medium transition-all duration-500 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                } ${
                  isActive
                    ? "bg-white/5 text-[#C6A15B]"
                    : "text-white/80 hover:bg-white/5 hover:text-[#C6A15B]"
                }`}
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    isActive ? "w-6 bg-[#C6A15B]" : "w-3 bg-white/30"
                  }`}
                />
                {item.label}
              </a>
            );
          })}
        </nav>
      </aside>
    </>
  );
}