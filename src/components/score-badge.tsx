import { cn } from "@/lib/utils";

const ranges = [
  { min: 0, color: "bg-danger/15 text-danger", label: "Needs Work" },
  { min: 60, color: "bg-warning/15 text-warning", label: "Potential" },
  { min: 75, color: "bg-brand/15 text-brand", label: "Spiky" },
];

export function ScoreBadge({ score }: { score: number }) {
  const range = [...ranges].reverse().find((r) => score >= r.min) ?? ranges[0];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
        range.color,
      )}
    >
      <span>{range.label}</span>
      <strong className="text-base leading-none">{score}</strong>
    </span>
  );
}
