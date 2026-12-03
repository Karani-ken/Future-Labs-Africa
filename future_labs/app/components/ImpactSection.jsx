"use client";

import { useEffect, useRef, useState } from "react";

const statistics = [
  { value: 5000, label: "Graduates Trained" },
  { value: 100, label: "Partner Companies" },
  { value: 3500, label: "Successfully Placed" },
];

function AnimatedStat({ value }) {
  const [count, setCount] = useState(0);
  const statRef = useRef(null);

  useEffect(() => {
    const element = statRef.current;
    if (!element) return;

    let animationFrameId;
    if (!("IntersectionObserver" in window)) {
      animationFrameId = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(animationFrameId);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(value);
        return;
      }

      const duration = 1600;
      const startTime = performance.now();
      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(value * easedProgress));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        }
      };

      animationFrameId = requestAnimationFrame(animate);
    }, { threshold: 0.4 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [value]);

  return (
    <span ref={statRef} aria-hidden="true">
      {count.toLocaleString()}+
    </span>
  );
}

export default function ImpactSection() {
  return (
    <section aria-labelledby="impact-heading" className="bg-navy text-navy py-16">
      <div className="container mx-auto max-w-7xl px-6">
        <h2 id="impact-heading" className="sr-only">Our Impact</h2>
        <dl className="grid grid-cols-1 gap-8 border-b border-slate/15  text-center sm:grid-cols-3">
          {statistics.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse items-center">
              <dt className="mt-2 text-base text-green">{label}</dt>
              <dd className="text-4xl font-bold text-white sm:text-5xl">
                <AnimatedStat value={value} />
                <span className="sr-only">{value.toLocaleString()}+</span>
              </dd>
            </div>
          ))}
        </dl>

        
      </div>
    </section>
  );
}
