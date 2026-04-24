import { useNotifications } from "../context/NotificationContext";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Bell, CheckCheck, Mail, MessageSquare, Smartphone, Circle, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const iconByType = { info: Info, success: CheckCircle2, warning: AlertCircle };
const channelIcon = { email: Mail, sms: MessageSquare, push: Smartphone };

export const NotificationDropdown = () => {
  const { items, unread, markAllRead, markRead } = useNotifications();
  const { user } = useAuth();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="relative" data-testid="notification-bell">
          <Bell className="w-4 h-4" />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center ring-2 ring-background">
              {unread}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[360px] p-0" data-testid="notification-dropdown">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div>
            <div className="font-display text-sm font-semibold">Notifications</div>
            <div className="text-xs text-muted-foreground">{unread} unread</div>
          </div>
          <Button variant="ghost" size="sm" className="text-xs" onClick={markAllRead} data-testid="mark-all-read">
            <CheckCheck className="w-3.5 h-3.5 mr-1" /> Mark all
          </Button>
        </div>
        <ScrollArea className="max-h-[360px]">
          {items.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">You're all caught up</div>
          ) : (
            items.map((n) => {
              const Icon = iconByType[n.type] || Info;
              const Ch = channelIcon[n.channel] || Smartphone;
              return (
                <button
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`w-full text-left flex gap-3 px-4 py-3 hover:bg-muted/50 border-b border-border/60 transition-colors ${!n.read ? "bg-primary/[0.04]" : ""}`}
                  data-testid={`notif-${n.id}`}
                >
                  <div className={`w-8 h-8 shrink-0 rounded-md flex items-center justify-center ring-1 ring-border ${
                    n.type === "success" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                    n.type === "warning" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                    "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">{n.title}</span>
                      {!n.read && <Circle className="w-2 h-2 fill-primary text-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.body}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] text-muted-foreground">
                      <Ch className="w-3 h-3" />
                      <span className="uppercase tracking-wider">{n.channel}</span>
                      <span>·</span>
                      <span>{n.time}</span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </ScrollArea>
        <div className="px-4 py-2 border-t border-border">
          <Link to={`/${user?.role}/notifications`} className="text-xs text-primary font-medium hover:underline" data-testid="view-all-notifications">
            View all notifications →
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
