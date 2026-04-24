import { useNotifications } from "../context/NotificationContext";
import { Button } from "../components/ui/button";
import { Mail, MessageSquare, Smartphone, CheckCheck, Trash2, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { EmptyState } from "../components/EmptyState";

const iconByType = { info: Info, success: CheckCircle2, warning: AlertCircle };
const channelIcon = { email: Mail, sms: MessageSquare, push: Smartphone };

export default function NotificationsPage() {
  const { items, markAllRead, markRead, remove, unread } = useNotifications();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <span className="label-eyebrow">Center</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">All Notifications</h2>
          <p className="text-sm text-muted-foreground mt-1">{unread} unread · {items.length} total</p>
        </div>
        <Button onClick={markAllRead} variant="outline" data-testid="mark-all">
          <CheckCheck className="w-4 h-4 mr-2" /> Mark all as read
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState title="No notifications" description="You'll see updates about appointments, prescriptions, and system alerts here." />
      ) : (
        <div className="rounded-lg border border-border bg-card divide-y divide-border">
          {items.map((n) => {
            const Icon = iconByType[n.type] || Info;
            const Ch = channelIcon[n.channel] || Smartphone;
            return (
              <div key={n.id} className={`p-4 sm:p-5 flex gap-4 transition-colors ${!n.read ? "bg-primary/[0.03]" : ""}`} data-testid={`notif-row-${n.id}`}>
                <div className={`w-10 h-10 shrink-0 rounded-md flex items-center justify-center ring-1 ring-border ${
                  n.type === "success" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                  n.type === "warning" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                  "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-medium">{n.title}</span>
                    {!n.read && <span className="label-eyebrow !text-primary">New</span>}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{n.body}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><Ch className="w-3.5 h-3.5" /> {n.channel.toUpperCase()}</span>
                    <span>·</span>
                    <span>{n.time}</span>
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  {!n.read && (
                    <Button size="icon" variant="ghost" onClick={() => markRead(n.id)} data-testid={`mark-${n.id}`}>
                      <CheckCheck className="w-4 h-4" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" onClick={() => remove(n.id)} className="text-rose-500" data-testid={`del-${n.id}`}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
