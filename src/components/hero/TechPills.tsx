"use client";

const tech = [
  "PHP",
  "Laravel",
  "React",
  "Next.js",
  "MySQL",
  "REST APIs",
];

export default function TechPills() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {tech.map((item) => (
        <span
          key={item}
          className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground transition-all duration-300 hover:border-primary/50

hover:text-primary

hover:bg-primary/5

hover:-translate-y-1"
        >
          {item}
        </span>
      ))}
    </div>
  );
}