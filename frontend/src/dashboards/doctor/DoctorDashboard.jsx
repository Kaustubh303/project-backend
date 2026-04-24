import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { useAuth } from "../../context/AuthContext";
import { StatCard } from "../../components/StatCard";
import { ChartCard, BarChartView, LineChartView } from "../../charts/Charts";
import { Loader } from "../../components/Loader";
import { CalendarDays, Users, FileCheck, Clock } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { statusColors, formatDate } from "../../utils/helpers";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [today, setToday] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const iso = new Date().toISOString().split("T")[0];
    api.getAppointments({ doctorId: user.id, date: iso }).then(r => { setToday(r); setLoading(false); });
  }, [user.id]);

  // mock per-day chart (last 7 days)
  const perDay = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { label: d.toLocaleDateString("en-US", { weekday: "short" }), appts: Math.round(6 + Math.random() * 10) };
  });
  const weeklyVisits = Array.from({ length: 4 }, (_, i) => ({
    week: `W${i + 1}`, new: Math.round(12 + Math.random() * 10), returning: Math.round(20 + Math.random() * 15),
  }));

  if (loading) return <Loader />;

  const totalToday = today.length;
  const pending = today.filter(a => a.status === "pending").length;
  const completed = today.filter(a => a.status === "completed").length;

  return (
    <div className="space-y-6" data-testid="doctor-dashboard">
      <div>
        <span className="label-eyebrow">Clinic Today</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Good morning, {user.name.split(" ").slice(-1)}</h2>
        <p className="text-sm text-muted-foreground mt-1">{formatDate(new Date(), { weekday: "long", month: "long", day: "numeric" })}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard testId="kpi-today" label="Today's appointments" value={totalToday} icon={CalendarDays} accent="emerald" />
        <StatCard testId="kpi-pending" label="Pending review" value={pending} icon={Clock} accent="amber" />
        <StatCard testId="kpi-completed" label="Completed" value={completed} icon={FileCheck} accent="blue" />
        <StatCard testId="kpi-total-patients" label="Total patients" value="1,240" trend="+24" hint="this month" icon={Users} accent="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-lg border border-border bg-card" data-testid="today-appointments">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <div>
              <span className="label-eyebrow">Schedule</span>
              <h3 className="font-display text-lg font-medium mt-1">Today's appointments</h3>
            </div>
            <Button asChild variant="outline" size="sm"><Link to="/doctor/appointments">View all</Link></Button>
          </div>
          <div className="divide-y divide-border">
            {today.length === 0 ? (
              <div className="p-10 text-center text-sm text-muted-foreground">No appointments today. Enjoy the calm.</div>
            ) : today.map(a => (
              <div key={a.id} className="p-4 sm:p-5 flex items-center gap-4 hover:bg-muted/30 transition-colors">
                <div className="w-14 h-14 rounded-md bg-primary/10 text-primary flex flex-col items-center justify-center">
                  <span className="text-[10px] label-eyebrow !text-primary">{a.time.split(":")[0]}h</span>
                  <span className="font-display font-semibold text-sm">{a.time}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium">{a.patientName}</span>
                    <Badge variant="outline" className={statusColors[a.status]}>{a.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{a.reason}</p>
                  <div className="text-[10px] mono text-muted-foreground mt-1">Token {a.token}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <ChartCard testId="chart-per-day" title="Appointments / day" subtitle="Last 7 days" height={200}>
            <BarChartView data={perDay} xKey="label" series={[{ key: "appts", label: "Appointments", color: "hsl(var(--chart-1))" }]} />
          </ChartCard>
          <ChartCard testId="chart-visits" title="Weekly patient visits" subtitle="New vs returning" height={200}>
            <LineChartView data={weeklyVisits} xKey="week" series={[
              { key: "new", label: "New", color: "hsl(var(--chart-1))" },
              { key: "returning", label: "Returning", color: "hsl(var(--chart-2))" },
            ]} />
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
