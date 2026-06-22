import { scoreToColor } from "@/lib/utils";

interface ScoreBarProps {
  score: number;
  max?: number;
  showLabel?: boolean;
  size?: "sm" | "md";
}

export default function ScoreBar({
  score,
  max = 10,
  showLabel = true,
  size = "sm",
}: ScoreBarProps) {
  const pct = Math.min((score / max) * 100, 100);
  const height = size === "md" ? "h-2" : "h-1.5";

  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 ${height} rounded-full bg-surface-200 overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500`}
          style={{
            width: `${pct}%`,
            backgroundColor:
              score >= 8
                ? "#10b981"
                : score >= 6
                  ? "#0ea5e9"
                  : score >= 4
                    ? "#f59e0b"
                    : "#f43f5e",
          }}
        />
      </div>
      {showLabel && (
        <span
          className={`text-xs font-medium ${
            score >= 8
              ? "text-emerald-600"
              : score >= 6
                ? "text-sky-600"
                : score >= 4
                  ? "text-amber-600"
                  : "text-rose-600"
          }`}
        >
          {score}/10
        </span>
      )}
    </div>
  );
}
