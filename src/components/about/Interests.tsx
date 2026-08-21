"use client";

import { motion } from "framer-motion";
import { about } from "@/data/about";

export default function Interests() {
  return (
    <div className="mt-14">
      <h3 className="text-xl font-semibold tracking-tight">
        Outside the IDE
      </h3>

      <p className="mt-2 text-sm text-muted-foreground">
        A few interests that keep me curious and creative.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {about.interests.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 px-4 py-2.5 backdrop-blur-sm"
            >
              <Icon className="h-5 w-5 text-primary" />

              <span className="text-sm font-medium">
                {item.title}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}