import { CheckCircle2 } from "lucide-react";

type HighlightsProps = {
  highlights: string[];
};

export default function Highlights({
  highlights,
}: HighlightsProps) {
  return (
    <div>
      <h3 className="mb-6 text-lg font-semibold tracking-tight">
        Impact
      </h3>

      <div className="space-y-4">
        {highlights.map((highlight) => (
          <div
            key={highlight}
            className="flex items-start gap-3"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

            <p className="leading-6 text-muted-foreground">
              {highlight}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}