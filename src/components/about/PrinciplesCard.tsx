"use client";

import { motion } from "framer-motion";
import { about } from "@/data/about";

export default function PrinciplesCard() {
  return (
    <motion.div
      whileHover={{
        y: -4,
        transition: {
          type: "spring",
          stiffness: 260,
          damping: 24,
        },
      }}
      className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 px-5
py-4 shadow-xl backdrop-blur-xl"
    >
      {/* Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-cyan-500/[0.03]" />

      {/* Soft Blur */}
      <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-70" />

      <div className="relative z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Philosophy
        </span>

        <h3 className="mt-3 text-2xl font-bold tracking-tight">
          How I Build
        </h3>

        <div className="mt-3 h-px w-16 bg-primary/40" />

        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          I believe good software should be easy to maintain, simple to scale,
          secure by default, and enjoyable for teams to work on.
        </p>

        <div className="mt-8 space-y-3.5">
          {about.principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.45,
                }}
                className="group/item flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 transition-all duration-300 group-hover/item:border-primary/40 group-hover/item:bg-primary/10">
                  <Icon className="h-5 w-5 text-primary transition-transform duration-300 group-hover/item:scale-110" />
                </div>

                <div>
                  <h4 className="font-semibold">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

       
      </div>
    </motion.div>
  );
}