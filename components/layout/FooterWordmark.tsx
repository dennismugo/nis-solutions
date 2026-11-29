"use client";

import { useEffect, useRef, useState } from "react";

interface FooterWordmarkProps {
  text?: string;
}

export default function FooterWordmark({ text = "NILE ICT" }: FooterWordmarkProps) {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const compactText = text.replace(/\s+/g, "").toUpperCase();

  useEffect(() => {
    const wordmark = wordmarkRef.current;
    if (!wordmark) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(wordmark);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wordmarkRef}
      className={`w-full select-none transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      aria-label={text}
    >
      <svg
        aria-hidden="true"
        className="block h-auto w-full"
        viewBox="0 -17 1000 120"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="footer-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B5594" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#2B427B" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#182849" stopOpacity="0" />
          </linearGradient>
        </defs>
        <text
          x="500"
          y="141"
          textAnchor="middle"
          textLength="980"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#footer-wordmark-fade)"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="220"
          fontWeight="800"
        >
          {compactText}
        </text>
      </svg>
      <span className="sr-only">{text}</span>
    </div>
  );
}
