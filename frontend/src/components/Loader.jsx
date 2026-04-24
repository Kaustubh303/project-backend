import { Loader2 } from "lucide-react";

export const Loader = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground" data-testid="loader">
    <Loader2 className="w-6 h-6 animate-spin text-primary" />
    <span className="text-sm">{label}</span>
  </div>
);

export const SkeletonLine = ({ className = "" }) => (
  <div className={`h-3 rounded bg-muted animate-pulse ${className}`} />
);

export const CardSkeleton = () => (
  <div className="rounded-lg border border-border bg-card p-6 space-y-3">
    <SkeletonLine className="w-1/3" />
    <SkeletonLine className="w-2/3" />
    <SkeletonLine className="w-1/2" />
  </div>
);
