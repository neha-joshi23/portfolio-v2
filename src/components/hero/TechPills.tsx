"use client";

import { skills } from "@/data/skills";

export default function TechPills() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {skills.map((skill) => (
        <span
          key={skill}
          className="
            rounded-full
            border
            border-border
            bg-card/60
            px-4
            py-2
            text-sm
            text-muted-foreground
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-primary/50
            hover:bg-primary/5
            hover:text-primary
          "
        >
          {skill}
        </span>
      ))}
    </div>
  );
}