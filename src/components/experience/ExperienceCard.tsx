import StickyExperience from "@/components/experience/StickyExperience";

export default function Experience() {
  return (
    <section className="py-32">

      <div className="container mx-auto">

        <div className="mx-auto mb-24 max-w-2xl text-center">

          <p className="text-sm uppercase tracking-[0.3em] text-primary">
            Experience
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight">
            My Engineering Journey
          </h2>

        </div>

      </div>

      <StickyExperience />

    </section>
  );
}