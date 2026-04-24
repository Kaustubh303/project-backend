import { Inbox } from "lucide-react";

export const EmptyState = ({ icon: Icon = Inbox, title = "Nothing here yet", description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 px-6 text-center" data-testid="empty-state">
    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4 ring-1 ring-border">
      <Icon className="w-7 h-7 text-muted-foreground" />
    </div>
    <h3 className="font-display text-lg font-medium mb-1">{title}</h3>
    {description && <p className="text-sm text-muted-foreground max-w-sm">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
