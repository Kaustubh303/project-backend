import { useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { NotificationProvider } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";
import { Toaster } from "../components/ui/sonner";

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <NotificationProvider role={user?.role}>
      <div className="flex min-h-screen bg-background">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 min-w-0 flex flex-col">
          <Navbar onToggleSidebar={() => setSidebarOpen((o) => !o)} />
          <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 page-enter">
            <Outlet />
          </main>
          <footer className="px-4 sm:px-6 lg:px-10 py-4 border-t border-border text-xs text-muted-foreground flex items-center justify-between">
            <span>© 2026 MediVault Clinic OS</span>
            <span className="label-eyebrow">v1.0 · Demo</span>
          </footer>
        </div>
        <Toaster richColors position="top-right" />
      </div>
    </NotificationProvider>
  );
};
