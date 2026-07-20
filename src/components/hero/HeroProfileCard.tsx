"use client";

import { motion } from "framer-motion";

const techStack = [
  "PHP",
  "Laravel",
  "React",
  "Next.js",
  "MySQL",
  "REST API",
];

const stats = [
  { value: "6+", label: "Years" },
  { value: "40+", label: "Projects" },
  { value: "15+", label: "APIs" },
];

export default function HeroProfileCard() {
  return (
    <motion.div
  whileHover={{
    y: -8,
    scale: 1.02,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  }}
      className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-border/60 bg-card/55 p-8 shadow-2xl backdrop-blur-xl transition-all duration-500 group-hover:shadow-[0_20px_80px_rgba(59,130,246,0.15)]"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">


        <h3 className="text-3xl font-bold tracking-tight">
          Neha Joshi
        </h3>

        <p className="mt-2 text-primary">
          Backend Engineer | PHP & Laravel
        </p>

        {/* Stats */}

        <div className="mt-8 grid grid-cols-3 gap-3">

          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border/60 bg-background/40 py-5 text-center"
            >
              <h4 className="text-3xl font-black">
                {item.value}
              </h4>

              <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}

        </div>

        {/* Stack */}

        <div className="mt-8">

          <h5 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            TECH STACK
          </h5>

          <div className="flex flex-wrap gap-2">

            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-background/40 px-3 py-1 text-sm transition-all duration-300 group-hover:border-primary/40"
              >
                {tech}
              </span>
            ))}

          </div>

        </div>

        {/* Status */}

        <div className="mt-8 rounded-2xl bg-primary/10 py-3 text-center text-sm font-medium text-primary transition-all duration-300 group-hover:bg-primary/20">
          🟢 Available for New Opportunities
        </div>

      </div>
    </motion.div>
  );
}