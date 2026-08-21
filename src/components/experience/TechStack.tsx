import { Experience } from "@/data/experience";

type TechStackProps = {
  technologies: Experience["technologies"];
};

export default function TechStack({
  technologies,
}: TechStackProps) {
  return (
    <div>
      <h3 className="mb-6 text-lg font-semibold tracking-tight">
        Tech Stack
      </h3>

      <div className="flex flex-wrap gap-3">
        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <div
              key={tech.name}
              className="
                flex
                items-center
                gap-2
                rounded-full
                border
                border-border
                bg-background/60
                px-3
                py-2
                transition-colors
                hover:bg-accent
              "
            >
              <Icon className="h-4 w-4" />

              <span className="text-sm font-medium">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}