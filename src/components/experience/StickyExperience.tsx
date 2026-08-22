"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { experience } from "@/data/experience";
import ExperienceCard from "./ExperienceCard";

export default function StickyExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const cardProgress = useTransform(
    scrollYProgress,
    [0, 1],
    [0, experience.length - 1]
  );

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        height: `${experience.length * 100}vh`,
      }}
    >
      <div className="sticky top-24 flex h-[calc(100vh-6rem)] items-start justify-center overflow-hidden pt-8">
        <div className="relative h-[560px] w-full max-w-[860px]">

          {experience.map((item, index) => {
            const start = index;

            const enterStart = start - 0.15;
            const activeStart = start;
            const leaveStart = start + 0.72;
            const leaveEnd = start + 1;

            const opacity = useTransform(
              cardProgress,
              [enterStart, activeStart, leaveStart, leaveEnd],
              [
                index === 0 ? 1 : 0,
                1,
                index === experience.length - 1 ? 1 : 0,
                0,
              ]
            );

            const y = useTransform(
              cardProgress,
              [enterStart, activeStart, leaveStart, leaveEnd],
              [
                index === 0 ? 0 : 35,
                0,
                -10,
                -35,
              ]
            );

            const scale = useTransform(
              cardProgress,
              [enterStart, activeStart, leaveStart, leaveEnd],
              [
                index === 0 ? 1 : 0.97,
                1,
                0.985,
                0.96,
              ]
            );

            const zIndex = experience.length - index;

            return (
              <motion.div
                key={`${item.company}-${item.role}`}
                style={{
                  opacity,
                  y,
                  scale,
                  zIndex,
                }}
                className="absolute inset-0"
              >
                <ExperienceCard experience={item} />
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}