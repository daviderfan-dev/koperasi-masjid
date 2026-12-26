"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [dir, setDir] = useState<"down" | "up">("down");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDir(entry.boundingClientRect.top >= 0 ? "down" : "up");
            setVisible(true);
          } else {
            setDir(entry.boundingClientRect.top < 0 ? "up" : "down");
            setVisible(false);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = { "--reveal-delay": `${visible ? delay : 0}ms` } as CSSProperties;

  return (
    <div
      ref={ref}
      data-reveal={dir}
      data-visible={visible ? "true" : "false"}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}