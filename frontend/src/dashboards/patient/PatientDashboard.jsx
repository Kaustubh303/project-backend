import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/mockData";
import { StatCard } from "../../components/StatCard";
import { Loader } from "../../components/Loader";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";
import { CalendarDays, Pill, Clock, Activity } from "lucide-react";
import { statusColors, formatDate } from "../../utils/helpers";

export default function PatientDashboard() {
  const { user } = useAuth();
  const [appts, setAppts] = useState([]);
  const [rx, setRx] = useState([]);

  useEffect(() => {
    api.getAppointments({ patientId: user.id }).then(setAppts);
    api.getPrescriptions({ patientId: user.id }).then(setRx);
  }, [user.id]);

  if (!appts || !rx) return <Loader />;

  const upcoming = appts.filter(a => a.status === "confirmed" || a.status === "pending");
  const nextAppt = upcoming[upcoming.length - 1] || upcoming[0];

  return (
    <div className="space-y-6" data-testid="patient-dashboard">
      <div>
        <span className="label-eyebrow">Hello</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">{user.name.split(" ")[0]}, here is your care summary</h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard testId="p-upcoming" label="Upcoming" value={upcoming.length} icon={CalendarDays} accent="emerald" />
        <StatCard testId="p-completed" label="Completed" value={appts.filter(a => a.status === "completed").length} icon={Activity} accent="blue" />
        <StatCard testId="p-rx" label="Prescriptions" value={rx.length} icon={Pill} accent="amber" />
        <StatCard testId="p-next" label="Next visit" value={nextAppt ? formatDate(nextAppt.date, { month: "short", day: "numeric" }) : "—"} hint={nextAppt?.time} icon={Clock} accent="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-lg border border-border bg-card">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div>
              <span className="label-eyebrow">Next appointments</span>
              <h3 className="font-display text-lg font-medium mt-1">Coming up</h3>
            </div>
            <Button asChild size="sm"><Link to="/patient/book">Book new</Link></Button>
          </div>
          <div className="divide-y divide-border">
            {upcoming.length === 0 && (
              <div className="p-10 text-center text-sm text-muted-foreground">No upcoming visits. Schedule your next appointment.</div>
            )}
            {upcoming.slice(0, 4).map(a => (
              <div key={a.id} className="p-4 flex items-center gap-4">
                <div className="w-14 h-14 rounded-md bg-primary/10 text-primary flex flex-col items-center justify-center">
                  <span className="label-eyebrow !text-primary text-[9px]">{formatDate(a.date, { month: "short" }).toUpperCase()}</span>
                  <span className="font-display font-semibold text-lg">{new Date(a.date).getDate()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{a.doctorName}</div>
                  <div className="text-xs text-muted-foreground">{a.specialty} · <span className="mono">{a.time}</span></div>
                </div>
                <Badge variant="outline" className={statusColors[a.status]}>{a.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div>
              <span className="label-eyebrow">Prescriptions</span>
              <h3 className="font-display text-lg font-medium mt-1">Recent</h3>
            </div>
            <Button asChild size="sm" variant="outline"><Link to="/patient/prescriptions">All</Link></Button>
          </div>
          <div className="divide-y divide-border">
            {rx.slice(0, 4).map(r => (
              <div key={r.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-sm truncate">{r.diagnosis}</span>
                  <Badge variant="outline" className={statusColors[r.status]}>{r.status}</Badge>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{r.doctorName} · {formatDate(r.date)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
