import { Progress } from "./ui/progress";
import { User, ArrowRight, Check } from "lucide-react";

export const QueueToken = ({ queue = [] }) => {
  const total = queue.length;
  const done = queue.filter(q => q.status === "done").length;
  const active = queue.find(q => q.status === "active");
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="rounded-lg border border-border bg-card p-6 space-y-6" data-testid="queue-token">
      <div className="flex items-center justify-between">
        <div>
          <span className="label-eyebrow">Live Queue</span>
          <h3 className="font-display text-lg font-medium mt-1">Token Progress</h3>
        </div>
        <div className="text-right">
          <div className="label-eyebrow">Now Serving</div>
          <div className="font-display text-2xl font-light text-primary mono">{active?.token || "—"}</div>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Progress</span>
          <span>{done} / {total} served</span>
        </div>
        <Progress value={pct} className="h-2" />
      </div>

      <div className="space-y-2">
        {queue.map((q) => (
          <div
            key={q.token}
            className={`flex items-center gap-3 p-3 rounded-md border transition-all ${
              q.status === "active"
                ? "border-primary/40 bg-primary/5 glow-emerald"
                : q.status === "done"
                ? "border-border bg-muted/30 opacity-60"
                : "border-border bg-card"
            }`}
            data-testid={`queue-row-${q.token}`}
          >
            <div className={`w-10 h-10 rounded-md flex items-center justify-center font-display text-sm font-semibold mono ${
              q.status === "active" ? "bg-primary text-primary-foreground" :
              q.status === "done" ? "bg-muted text-muted-foreground" :
              "bg-muted text-foreground"
            }`}>
              {q.status === "done" ? <Check className="w-4 h-4" /> : q.token.split("-")[1]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{q.patientName}</div>
              <div className="text-xs text-muted-foreground">{q.doctor}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] tracking-[0.2em] uppercase font-bold text-muted-foreground">{q.status}</div>
              {q.status === "active" && <ArrowRight className="w-4 h-4 text-primary ml-auto mt-1 animate-pulse" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
