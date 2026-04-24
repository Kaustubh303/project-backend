export const formatDate = (dateStr, opts = { month: "short", day: "numeric", year: "numeric" }) => {
  if (!dateStr) return "";
  const d = typeof dateStr === "string" ? new Date(dateStr) : dateStr;
  return d.toLocaleDateString("en-US", opts);
};

export const formatTime = (t) => t;

export const statusColors = {
  confirmed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  completed: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  cancelled: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  ready: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  filled: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  active: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  waiting: "bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30",
  done: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
};

export const currency = (n) => "$" + Number(n || 0).toLocaleString();

export const initials = (name) => {
  if (!name) return "??";
  const parts = name.replace("Dr. ", "").split(" ");
  return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
};

export const roleLabel = {
  admin: "Administrator",
  doctor: "Doctor",
  receptionist: "Receptionist",
  patient: "Patient",
};
