"use client";

import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import HeroProfileCard from "@/components/hero/HeroProfileCard";
import TechPills from "@/components/hero/TechPills";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-20 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
            Building
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Scalable Backend
            </span>
            <br />
            Systems.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
            I build scalable backend systems, secure REST APIs, and modern web
            applications with a focus on performance, maintainability, and user
            experience.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <button className="group inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-4 font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(59,130,246,0.28)] active:translate-y-0">

              View Projects

              <ArrowRight
                size={18}
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
              />

            </button>

            <button className="group inline-flex items-center justify-center rounded-2xl border border-border bg-card/50 px-8 py-4 font-medium backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/5">

              Download Resume

              <Download
                size={18}
                className="ml-2 transition-transform duration-300 group-hover:translate-y-0.5"
              />

            </button>

          </div>

          <TechPills />

        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="flex justify-center"
        >
          <HeroProfileCard />
        </motion.div>

      </div>

    </section>
  );
}