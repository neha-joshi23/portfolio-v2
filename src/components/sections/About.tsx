"use client";

import { motion } from "framer-motion";

import { about } from "@/data/about";
import PrinciplesCard from "@/components/about/PrinciplesCard";
import Interests from "@/components/about/Interests";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-32"
    >
      <div className="grid items-start gap-16 lg:grid-cols-[0.68fr_1.35fr] lg:gap-24">

        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:pt-16"
        >
          <PrinciplesCard />
        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            {about.eyebrow}
          </span>

          <h2 className="mt-5 max-w-2xl md:text-[3.15rem] font-black leading-tight md:text-5xl">
            {about.heading}
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            {about.description}
          </p>

          <div className="mt-14">
            <Interests />
          </div>
        </motion.div>

      </div>
    </section>
  );
}