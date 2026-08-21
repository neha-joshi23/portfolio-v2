import {
  Shield,
  Layers3,
  Zap,
  Workflow,
  Plane,
  BookOpen,
  Puzzle,
  Gamepad2,
} from "lucide-react";

export const about = {
  eyebrow: "About",

  heading: "Thoughtfully engineered. Built to scale.",

description:
  "I build backend systems that prioritize scalability, maintainability, and long-term business value. I enjoy turning complex requirements into clean, reliable software that teams can confidently build upon.",

principles: [
  {
    title: "Clean Architecture",
    description:
      "Designing systems that remain maintainable as products evolve.",
    icon: Layers3,
  },
  {
    title: "API-First Development",
    description:
      "Building reusable APIs that power scalable applications.",
    icon: Workflow,
  },
  {
    title: "Performance First",
    description:
      "Optimizing applications for speed, efficiency and reliability.",
    icon: Zap,
  },
  {
    title: "Security by Design",
    description:
      "Protecting applications from the foundation upward.",
    icon: Shield,
  },
],

  interests: [
  {
    title: "Traveling",
    icon: Plane,
  },
  {
    title: "Problem Solving",
    icon: Puzzle,
  },
  {
    title: "Continuous Learning",
    icon: BookOpen,
  },
  {
    title: "Gaming",
    icon: Gamepad2,
  },
],
};