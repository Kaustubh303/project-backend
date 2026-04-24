import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import { Menu, Search } from "lucide-react";
import { NotificationDropdown } from "./NotificationDropdown";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { initials, roleLabel } from "../utils/helpers";

const titleByPath = (path) => {
  const segs = path.split("/").filter(Boolean);
  if (segs.length <= 1) return "Overview";
  return segs[1].replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
};

export const Navbar = ({ onToggleSidebar }) => {
  const { user } = useAuth();
  const location = useLocation();
  const title = titleByPath(location.pathname);

  return (
    <header className="sticky top-0 z-20 h-16 bg-background/80 backdrop-blur-xl border-b border-border" data-testid="navbar">
      <div className="h-full px-4 lg:px-8 flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onToggleSidebar} data-testid="sidebar-open">
          <Menu className="w-5 h-5" />
        </Button>

        <div className="flex-1 min-w-0">
          <div className="label-eyebrow hidden sm:block">{roleLabel[user?.role]}</div>
          <h1 className="font-display text-lg sm:text-xl font-medium tracking-tight truncate">{title}</h1>
        </div>

        <div className="relative hidden md:block w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search patients, appointments..." className="pl-9 h-10 bg-muted/40" data-testid="navbar-search" />
        </div>

        <NotificationDropdown />

        <Avatar className="w-9 h-9 ring-2 ring-border">
          <AvatarImage src={user?.avatar} alt={user?.name} />
          <AvatarFallback>{initials(user?.name)}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
