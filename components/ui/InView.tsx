"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sets data-playing="true" the first time the element is on screen, so a
 * diagram's pulses run once when it is seen and not while it is off screen.
 * The pulses themselves are CSS; they also replay on hover.
 */
export default function InView({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-playing={seen}>
      {children}
    </div>
  );
}
