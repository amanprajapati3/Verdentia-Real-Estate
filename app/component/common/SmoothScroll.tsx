"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";

function AnchorScrollHandler() {
  const lenis = useLenis();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const source = event.target;
      if (!(source instanceof Element)) return;

      const link = source.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) {
        return;
      }

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search ||
        !url.hash
      ) {
        return;
      }

      const target = document.getElementById(url.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, "", url.hash);

      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      if (lenis) {
        lenis.scrollTo(target, { offset: -headerHeight });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1 - Math.pow(1 - t, 4)),
      }}
    >
      {children}
      <AnchorScrollHandler />
    </ReactLenis>
  );
}
