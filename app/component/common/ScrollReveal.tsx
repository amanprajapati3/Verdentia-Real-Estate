"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface ScrollRevealProps {
  children: ReactNode;
  /** Where the content travels in from. */
  direction?: RevealDirection;
  /** Delay in ms — use an index-based value to stagger items/cards. */
  delay?: number;
  /** Transition duration in ms. */
  duration?: number;
  /** Travel distance in px. */
  distance?: number;
  /** IntersectionObserver threshold. */
  threshold?: number;
  /** IntersectionObserver rootMargin. */
  rootMargin?: string;
  /** Reveal only once (default) or every time it enters/leaves the viewport. */
  once?: boolean;
  className?: string;
  style?: CSSProperties;
}

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function offsetFor(direction: RevealDirection, distance: number): string {
  switch (direction) {
    case "up":
      return `translate3d(0, ${distance}px, 0)`;
    case "down":
      return `translate3d(0, ${-distance}px, 0)`;
    case "left":
      return `translate3d(${-distance}px, 0, 0)`;
    case "right":
      return `translate3d(${distance}px, 0, 0)`;
    default:
      return "none";
  }
}

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 700,
  distance = 40,
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
  once = true,
  className = "",
  style,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => {
        setReduced(true);
        setVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  const revealStyle: CSSProperties = reduced
    ? {}
    : {
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : offsetFor(direction, distance),
        transition: `opacity ${duration}ms ${EASING}, transform ${duration}ms ${EASING}`,
        transitionDelay: `${delay}ms`,
        willChange: "opacity, transform",
      };

  return (
    <div ref={ref} className={className} style={{ ...revealStyle, ...style }}>
      {children}
    </div>
  );
}
