import { ArrowDown, ArrowUp } from "lucide-react";

export const StatCard = ({ label, value, trend, icon: Icon, hint, accent = "emerald", testId }) => {
  const accentMap = {
    emerald: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 ring-emerald-500/20",
    amber: "text-amber-600 dark:text-amber-400 bg-amber-500/10 ring-amber-500/20",
    blue: "text-blue-600 dark:text-blue-400 bg-blue-500/10 ring-blue-500/20",
    violet: "text-violet-600 dark:text-violet-400 bg-violet-500/10 ring-violet-500/20",
  };
  const isUp = trend?.startsWith("+");
  return (
    <div
      className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
      data-testid={testId}
    >
      <div className="flex items-start justify-between mb-6">
        <span className="label-eyebrow">{label}</span>
        {Icon && (
          <div className={`w-9 h-9 rounded-md flex items-center justify-center ring-1 ${accentMap[accent]}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <div className="font-display text-3xl sm:text-4xl font-light tracking-tight tabular-nums">{value}</div>
      <div className="flex items-center gap-2 mt-3">
        {trend && (
          <span className={`inline-flex items-center gap-1 text-xs font-medium ${isUp ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
            {isUp ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            {trend}
          </span>
        )}
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
    </div>
  );
};
