"use client";

import { useRef, useState } from "react";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { experience } from "@/data/experience";

export default function StickyExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useTransform(
    scrollYProgress,
    [0, 1],
    [0, experience.length]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(progress, "change", (latest) => {
    const index = Math.min(
      experience.length - 1,
      Math.floor(latest)
    );

    setActiveIndex(index);
  });

  const current = experience[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        height: `${experience.length * 100}vh`,
      }}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center">
        <div
          className="
            flex
            h-[500px]
            w-full
            max-w-[860px]
            items-center
            justify-center
            rounded-[30px]
            border
            border-border
            bg-card
            shadow-xl
          "
        >
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">
              {current.duration}
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              {current.role}
            </h2>

            <p className="mt-2 text-lg text-muted-foreground">
              {current.company}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}