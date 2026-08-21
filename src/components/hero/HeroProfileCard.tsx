"use client";

import { personal } from "@/data/personal";
import { motion } from "framer-motion";
import {
  Server,
  Workflow,
  Database,
  Gauge,
} from "lucide-react";

const icons = {
  server: Server,
  workflow: Workflow,
  database: Database,
  gauge: Gauge,
} as const;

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
      className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-border/60 bg-card/55 p-8 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_80px_rgba(59,130,246,0.15)]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">

        {/* Header */}
        <h3 className="text-4xl font-bold tracking-tight">
          {personal.name}
        </h3>

        <p className="mt-3 text-base font-medium text-primary">
          {personal.title}
        </p>

        <div className="my-8 h-px bg-border/20" />

        {/* Expertise */}
        <div>
          <h3 className="text-sm font-semibold tracking-[0.18em] text-muted-foreground">
            Expertise
          </h3>

          <div className="mt-6 space-y-5">
            {personal.coreExpertise.map((item) => {
              const Icon = icons[item.icon as keyof typeof icons];

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <Icon className="h-5 w-5 text-primary shrink-0" />

                  <span className="text-sm font-medium text-foreground/90">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="my-8 h-px bg-border/20" />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {personal.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/60 bg-background/40 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5"
            >
              <h4 className="text-4xl font-bold">
                {stat.value}
              </h4>

              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="my-8 h-px bg-border/20" />

        {/* Availability */}
        <div className="flex items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/5 py-4">
          <div className="mr-3 h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />

          <span className="text-sm font-medium text-emerald-300">
            {personal.availability}
          </span>
        </div>

      </div>
    </motion.div>
  );
}