"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  FaLaravel,
  FaPhp,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

const skills = [
  {
    icon: <FaPhp size={22} />,
    label: "PHP",
  },
  {
    icon: <FaLaravel size={22} />,
    label: "Laravel",
  },
  {
    icon: <FaReact size={22} />,
    label: "React",
  },
  {
    icon: <SiNextdotjs size={22} />,
    label: "Next.js",
  },
  {
    icon: <FaDatabase size={22} />,
    label: "MySQL",
  },
];

const stats = [
  {
    number: 6,
    suffix: "+",
    title: "Years Experience",
  },
  {
    number: 40,
    suffix: "+",
    title: "Projects Delivered",
  },
  {
    number: 100,
    suffix: "%",
    title: "Client Focus",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
          About Me
        </span>

        <h2 className="mt-4 text-4xl font-black md:text-5xl">
          Building software that lasts.
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
          I'm a Senior PHP & Laravel Developer with over 6 years of experience
          building enterprise applications, REST APIs, CRM systems, and scalable
          backend solutions. I enjoy solving complex business problems with
          clean architecture, optimized databases, and modern frontend
          experiences using React and Next.js.
        </p>
      </motion.div>

      <div className="mt-14 flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
            className="flex items-center gap-3 rounded-2xl border bg-background px-5 py-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            {skill.icon}
            <span>{skill.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {stats.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2 + index * 0.1,
            }}
            viewport={{ once: true }}
            className="rounded-3xl border p-8"
          >
            <div className="text-5xl font-black text-primary">
              <CountUp
                end={item.number}
                duration={2}
                suffix={item.suffix}
              />
            </div>

            <p className="mt-3 text-muted-foreground">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}