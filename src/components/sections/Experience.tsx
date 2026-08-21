import { experience } from "@/data/experience";
import ExperienceCard from "@/components/experience/ExperienceCard";

export default function Experience() {
  return (
    <section className="py-32">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">
            Experience
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Building products that scale.
          </h2>

          <p className="mt-6 text-muted-foreground">
            A journey through the teams I've worked with,
            the systems I've built, and the impact I've delivered.
          </p>
        </div>

        <div className="mt-20 flex justify-center">
  <div className="w-full max-w-6xl">
    <ExperienceCard experience={experience[0]} />
  </div>
</div>
      </div>
    </section>
  );
}