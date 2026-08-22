"use client";

import Highlights from "./Highlights";
import TechStack from "./TechStack";

import type { Experience } from "@/data/experience";

type ExperienceCardProps = {
  experience: Experience;
};

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  return (
    <article
      className={`
        relative
        h-full
        w-full
        overflow-hidden
        rounded-[30px]
        border
        ${experience.accent.border}
        bg-card
        shadow-2xl
      `}
    >
      {/* Accent glow */}
      <div
        className={`
          pointer-events-none
          absolute
          -right-24
          -top-24
          h-64
          w-64
          rounded-full
          blur-3xl
          ${experience.accent.badge}
        `}
      />

      <div className="relative flex h-full flex-col p-7 md:p-9">

        {/* Header */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {experience.duration}
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            {experience.role}
          </h2>

          <p className="mt-1 text-lg font-medium text-primary">
            {experience.company}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">
            {experience.overview}
          </p>
        </div>

        {/* Metrics */}
        <div
          className="
            mt-6
            grid
            grid-cols-2
            overflow-hidden
            rounded-2xl
            border
            border-border/60
            bg-background/30
            md:grid-cols-4
          "
        >
          {experience.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`
                px-3
                py-4
                text-center
                ${index > 0 ? "border-l border-border/60" : ""}
                ${index >= 2 ? "border-t border-border/60 md:border-t-0" : ""}
              `}
            >
              <p className="text-2xl font-black tracking-tight md:text-3xl">
                {metric.value}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-muted-foreground md:text-[11px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Impact + Tech Stack */}
        <div className="mt-6 grid flex-1 gap-7 md:grid-cols-[1.2fr_0.8fr]">
          <Highlights highlights={experience.highlights} />

          <TechStack technologies={experience.technologies} />
        </div>

      </div>
    </article>
  );
}