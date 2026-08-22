import {
  Database,
  Server,
  Workflow,
  Activity,
  GitBranch,
  Boxes,
  type LucideIcon,
} from "lucide-react";

type Technology = {
  name: string;
  icon: LucideIcon;
};

type Accent = {
  border: string;
  glow: string;
  badge: string;
};

export type Experience = {
  company: string;
  role: string;
  duration: string;

  accent: Accent;

  overview: string;

  metrics: {
    value: string;
    label: string;
  }[];

  highlights: string[];

  technologies: Technology[];
};

export const experience: Experience[] = [
  {
    company: "Digital Regenesys",
    role: "Backend Developer",
    duration: "Mar 2024 – Dec 2025",

    accent: {
      border: "border-blue-500/20",
      glow: "shadow-blue-500/10",
      badge: "bg-blue-500/10",
    },

    overview:
      "Built scalable CRM platforms and high-performance backend services powering enterprise workflows and modern REST APIs.",

    metrics: [
      {
        value: "50K+",
        label: "Daily Requests",
      },
      {
        value: "160",
        label: "Hours Saved / Month",
      },
      {
        value: "25%",
        label: "Lower API Latency",
      },
    ],

    highlights: [
      "Engineered 8 CRM modules that automated sales workflows.",
      "Optimized 12 REST APIs with Redis caching.",
      "Reduced API latency by 25%.",
      "Introduced Repository Pattern and coding standards.",
    ],

    technologies: [
      {
        name: "PHP",
        icon: Server,
      },
      {
        name: "Laravel",
        icon: Workflow,
      },
      {
        name: "Redis",
        icon: Boxes,
      },
      {
        name: "MySQL",
        icon: Database,
      },
      {
        name: "REST API",
        icon: Activity,
      },
      {
        name: "GitHub Actions",
        icon: GitBranch,
      },
    ],
  },

  {
    company: "Sieva Networks",
    role: "Senior PHP Developer",
    duration: "Apr 2022 – Mar 2024",

    accent: {
      border: "border-violet-500/20",
      glow: "shadow-violet-500/10",
      badge: "bg-violet-500/10",
    },

    overview:
      "Designed high-throughput backend systems, optimized database performance, and led engineering improvements across mission-critical products.",

    metrics: [
      {
        value: "2K+",
        label: "Transactions / Day",
      },
      {
        value: "35%",
        label: "Faster Queries",
      },
      {
        value: "60%",
        label: "Fewer Incidents",
      },
      {
        value: "500K+",
        label: "Database Records",
      },
    ],

    highlights: [
      "Designed 15+ REST API services.",
      "Optimized large reporting queries by 35%.",
      "Reduced production incidents by 60%.",
      "Mentored junior developers through code reviews.",
    ],

    technologies: [
      {
        name: "Laravel",
        icon: Workflow,
      },
      {
        name: "MySQL",
        icon: Database,
      },
      {
        name: "Redis",
        icon: Boxes,
      },
      {
        name: "Docker",
        icon: Server,
      },
      {
        name: "REST API",
        icon: Activity,
      },
    ],
  },

  {
    company: "BAMKO India",
    role: "PHP Developer",
    duration: "Jan 2019 – Dec 2021",

    accent: {
      border: "border-emerald-500/20",
      glow: "shadow-emerald-500/10",
      badge: "bg-emerald-500/10",
    },

    overview:
      "Built reusable backend architecture, modernized legacy applications, and delivered maintainable business solutions using PHP and CodeIgniter.",

    metrics: [
      {
        value: "20+",
        label: "Reusable Modules",
      },
      {
        value: "30%",
        label: "Faster Development",
      },
      {
        value: "50%",
        label: "Fewer Bugs",
      },
      {
        value: "25%",
        label: "Faster Load Time",
      },
    ],

    highlights: [
      "Built 20+ reusable backend modules.",
      "Migrated legacy PHP systems.",
      "Implemented PHPUnit testing.",
      "Improved development speed with SOLID architecture.",
    ],

    technologies: [
      {
        name: "PHP",
        icon: Server,
      },
      {
        name: "CodeIgniter",
        icon: Workflow,
      },
      {
        name: "MySQL",
        icon: Database,
      },
      {
        name: "JavaScript",
        icon: Activity,
      },
      {
        name: "AJAX",
        icon: GitBranch,
      },
    ],
  },
];