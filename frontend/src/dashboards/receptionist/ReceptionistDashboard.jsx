import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { StatCard } from "../../components/StatCard";
import { ChartCard, LineChartView } from "../../charts/Charts";
import { QueueToken } from "../../components/QueueToken";
import { AppointmentCalendar } from "../../components/AppointmentCalendar";
import { Loader } from "../../components/Loader";
import { Users, Clock, ListOrdered, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";

export default function ReceptionistDashboard() {
  const [queue, setQueue] = useState([]);
  const [appts, setAppts] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    api.getQueue().then(setQueue);
    api.getAppointments().then(setAppts);
  }, []);

  if (!queue.length || !appts.length) return <Loader />;

  const waiting = queue.filter(q => q.status === "waiting").length;
  const active = queue.find(q => q.status === "active");
  const completed = queue.filter(q => q.status === "done").length;

  const timeline = Array.from({ length: 8 }, (_, i) => ({
    hour: `${9 + i}:00`, appts: Math.round(2 + Math.random() * 6),
  }));

  return (
    <div className="space-y-6" data-testid="reception-dashboard">
      <div>
        <span className="label-eyebrow">Front Desk</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Live operations</h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard testId="kpi-waiting" label="Waiting" value={waiting} icon={Clock} accent="amber" />
        <StatCard testId="kpi-active" label="Now serving" value={active?.token || "—"} icon={Activity} accent="emerald" />
        <StatCard testId="kpi-served" label="Served today" value={completed} icon={ListOrdered} accent="blue" />
        <StatCard testId="kpi-today-appts" label="Appointments" value={appts.filter(a => a.date === new Date().toISOString().split("T")[0]).length} icon={Users} accent="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2"><QueueToken queue={queue} /></div>
        <div className="lg:col-span-3 space-y-6">
          <ChartCard testId="chart-timeline" title="Today's timeline" subtitle="Hourly appointments" height={200}>
            <LineChartView data={timeline} xKey="hour" series={[{ key: "appts", label: "Appts", color: "hsl(var(--chart-1))" }]} />
          </ChartCard>
          <AppointmentCalendar appointments={appts} onSelectDate={setSelectedDate} selectedDate={selectedDate} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button asChild><Link to="/receptionist/register">Register new patient</Link></Button>
        <Button asChild variant="outline"><Link to="/receptionist/book">Book appointment</Link></Button>
        <Button asChild variant="outline"><Link to="/receptionist/queue">Manage queue</Link></Button>
      </div>
    </div>
  );
}
