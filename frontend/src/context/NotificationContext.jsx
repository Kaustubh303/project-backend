import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

const NotificationContext = createContext(null);

const seedByRole = {
  admin: [
    { id: "n1", title: "Monthly revenue report ready", body: "February revenue up 12.4% MoM.", time: "2h ago", type: "info", read: false, channel: "email" },
    { id: "n2", title: "New doctor onboarded", body: "Dr. Lina Petrov joined Neurology.", time: "Yesterday", type: "success", read: false, channel: "sms" },
    { id: "n3", title: "Server health alert", body: "Queue service latency spiked briefly.", time: "2d ago", type: "warning", read: true, channel: "email" },
  ],
  doctor: [
    { id: "n1", title: "Appointment reminder", body: "Ms. Amelia Chen at 10:30 AM today.", time: "30m ago", type: "info", read: false, channel: "push" },
    { id: "n2", title: "New lab results", body: "CBC for patient PA-2031 uploaded.", time: "1h ago", type: "success", read: false, channel: "email" },
    { id: "n3", title: "Prescription filled", body: "Pharmacy confirmed dispense for PR-4421.", time: "Yesterday", type: "success", read: true, channel: "sms" },
  ],
  receptionist: [
    { id: "n1", title: "Queue at 8 patients", body: "Current token #A-012. Est. wait 22 min.", time: "Just now", type: "info", read: false, channel: "push" },
    { id: "n2", title: "Reschedule request", body: "Jordan Kim wants to move 3:00 PM appt.", time: "45m ago", type: "warning", read: false, channel: "sms" },
    { id: "n3", title: "New registration", body: "Patient PA-2104 registered online.", time: "2h ago", type: "success", read: true, channel: "email" },
  ],
  patient: [
    { id: "n1", title: "Appointment confirmed", body: "Wed 10:30 AM with Dr. Okafor.", time: "5m ago", type: "success", read: false, channel: "email" },
    { id: "n2", title: "Prescription ready", body: "Your prescription PR-4421 is available.", time: "2h ago", type: "success", read: false, channel: "sms" },
    { id: "n3", title: "Reminder", body: "Bring recent ECG report to next visit.", time: "Yesterday", type: "info", read: true, channel: "push" },
  ],
};

export const NotificationProvider = ({ children, role }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!role) {
      setItems([]);
      return;
    }
    const stored = localStorage.getItem(`mv_notifs_${role}`);
    setItems(stored ? JSON.parse(stored) : seedByRole[role] || []);
  }, [role]);

  useEffect(() => {
    if (role) localStorage.setItem(`mv_notifs_${role}`, JSON.stringify(items));
  }, [items, role]);

  const push = (n) => {
    const entry = {
      id: "n" + Date.now(),
      time: "Just now",
      read: false,
      type: "info",
      channel: "push",
      ...n,
    };
    setItems((x) => [entry, ...x]);
    toast(entry.title, { description: entry.body });
  };

  const markRead = (id) =>
    setItems((x) => x.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const markAllRead = () => setItems((x) => x.map((n) => ({ ...n, read: true })));

  const remove = (id) => setItems((x) => x.filter((n) => n.id !== id));

  const unread = items.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider value={{ items, push, markRead, markAllRead, remove, unread }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
};
