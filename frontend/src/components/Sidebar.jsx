import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  LayoutDashboard, Users, Stethoscope, UserCog, CalendarDays,
  Bell, Activity, LogOut, Moon, Sun, Pill, ClipboardList,
  CalendarClock, ListOrdered, UserRound, UserPlus, History,
  FileText, X
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { initials, roleLabel } from "../utils/helpers";

const NAV_CONFIG = {
  admin: [
    { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/admin/doctors", label: "Manage Doctors", icon: Stethoscope },
    { to: "/admin/patients", label: "Manage Patients", icon: Users },
    { to: "/admin/receptionists", label: "Receptionists", icon: UserCog },
    { to: "/admin/notifications", label: "Notifications", icon: Bell },
  ],
  doctor: [
    { to: "/doctor", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/doctor/appointments", label: "Appointments", icon: CalendarDays },
    { to: "/doctor/prescriptions", label: "Prescriptions", icon: Pill },
    { to: "/doctor/add-prescription", label: "New Prescription", icon: ClipboardList },
    { to: "/doctor/availability", label: "Availability", icon: CalendarClock },
    { to: "/doctor/notifications", label: "Notifications", icon: Bell },
  ],
  receptionist: [
    { to: "/receptionist", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/receptionist/register", label: "Register Patient", icon: UserPlus },
    { to: "/receptionist/book", label: "Book Appointment", icon: CalendarDays },
    { to: "/receptionist/queue", label: "Queue", icon: ListOrdered },
    { to: "/receptionist/doctors", label: "Doctor Availability", icon: Stethoscope },
    { to: "/receptionist/notifications", label: "Notifications", icon: Bell },
  ],
  patient: [
    { to: "/patient", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/patient/book", label: "Book Appointment", icon: CalendarDays },
    { to: "/patient/history", label: "History", icon: History },
    { to: "/patient/prescriptions", label: "Prescriptions", icon: FileText },
    { to: "/patient/notifications", label: "Notifications", icon: Bell },
    { to: "/patient/profile", label: "Profile", icon: UserRound },
  ],
};

export const Sidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const items = NAV_CONFIG[user?.role] || [];

  const doLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 shrink-0 border-r border-border bg-card transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
        data-testid="sidebar"
      >
        <div className="flex flex-col h-full">
          {/* Brand */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-border">
            <Link to={`/${user?.role}`} className="flex items-center gap-2.5" data-testid="sidebar-brand">
              <div className="w-8 h-8 rounded-lg bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center">
                <Activity className="w-4 h-4 text-primary" />
              </div>
              <div className="leading-tight">
                <div className="font-display font-semibold tracking-tight text-[15px]">MediVault</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Clinic OS</div>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose} data-testid="sidebar-close">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
            <div className="px-3 mb-3">
              <span className="label-eyebrow">{roleLabel[user?.role]} Menu</span>
            </div>
            {items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium ring-1 ring-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`
                }
                data-testid={`nav-${it.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <it.icon className="w-4 h-4 shrink-0" />
                <span>{it.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* User panel */}
          <div className="border-t border-border p-4 space-y-3">
            <div className="flex items-center gap-3 px-1">
              <Avatar className="w-9 h-9 ring-2 ring-border">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>{initials(user?.name)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{user?.name}</div>
                <div className="text-xs text-muted-foreground truncate">{user?.title}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 justify-center" onClick={toggle} data-testid="theme-toggle">
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <Button variant="outline" size="sm" className="flex-1 justify-center text-rose-600 hover:text-rose-700 dark:text-rose-400" onClick={doLogout} data-testid="logout-btn">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
