import StickyExperience from "@/components/experience/StickyExperience";

export default function Experience() {
  return (
    <section
          id="experience" className="scroll-mt-24 py-20">
      <div className="container mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">
            Experience
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight">
            My Engineering Journey
          </h2>

          <p className="mt-5 text-muted-foreground">
            A journey through the teams I've worked with,
            the systems I've built, and the impact I've delivered.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <StickyExperience />
      </div>
    </section>
  );
}