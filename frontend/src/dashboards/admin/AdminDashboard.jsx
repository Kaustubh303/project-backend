import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { StatCard } from "../../components/StatCard";
import { ChartCard, LineChartView, BarChartView, AreaChartView, PieChartView } from "../../charts/Charts";
import { Users, DollarSign, CalendarDays, Stethoscope, TrendingUp } from "lucide-react";
import { Loader } from "../../components/Loader";
import { currency } from "../../utils/helpers";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => { api.getAnalytics().then(setData); }, []);

  if (!data) return <Loader label="Loading analytics..." />;

  return (
    <div className="space-y-6" data-testid="admin-dashboard">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <span className="label-eyebrow">Administration</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Clinic performance, at a glance</h2>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <TrendingUp className="w-3.5 h-3.5 text-primary" />
          <span>Live updates · Feb 2026</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard testId="kpi-patients-today" label="Patients today" value={data.kpi.patientsToday} trend="+8.2%" hint="vs yesterday" icon={Users} accent="emerald" />
        <StatCard testId="kpi-revenue-month" label="Revenue this month" value={currency(data.kpi.revenueMonth)} trend="+12.4%" hint="MoM" icon={DollarSign} accent="amber" />
        <StatCard testId="kpi-appts-today" label="Appointments today" value={data.kpi.appointmentsToday} trend="+3" hint="scheduled" icon={CalendarDays} accent="blue" />
        <StatCard testId="kpi-active-doctors" label="Active doctors" value={data.kpi.activeDoctors} trend="+1" hint="on shift" icon={Stethoscope} accent="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard testId="chart-daily-patients" title="Daily patient volume" subtitle="Last 14 days">
            <AreaChartView data={data.dailyPatients} xKey="label" series={[
              { key: "patients", label: "Total", color: "hsl(var(--chart-1))" },
              { key: "newPatients", label: "New", color: "hsl(var(--chart-2))" },
            ]} />
          </ChartCard>
        </div>
        <ChartCard testId="chart-status-pie" title="Appointment status" subtitle="YTD distribution">
          <PieChartView data={data.appointmentStatusPie} />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard testId="chart-revenue" title="Revenue & expenses" subtitle="Last 8 weeks">
          <BarChartView data={data.revenueWeekly} xKey="week" series={[
            { key: "revenue", label: "Revenue", color: "hsl(var(--chart-1))" },
            { key: "expenses", label: "Expenses", color: "hsl(var(--chart-3))" },
          ]} />
        </ChartCard>
        <ChartCard testId="chart-appt-trend" title="Appointment trend" subtitle="Monthly, this year">
          <LineChartView data={data.appointmentTrend} xKey="month" series={[
            { key: "confirmed", label: "Confirmed", color: "hsl(var(--chart-1))" },
            { key: "cancelled", label: "Cancelled", color: "hsl(var(--chart-5))" },
          ]} />
        </ChartCard>
      </div>

      <ChartCard testId="chart-doctor-performance" title="Doctor performance" subtitle="Patients & revenue" height={320}>
        <BarChartView data={data.doctorPerformance} xKey="name" series={[
          { key: "patients", label: "Patients", color: "hsl(var(--chart-1))" },
          { key: "revenue", label: "Revenue ($)", color: "hsl(var(--chart-2))" },
        ]} />
      </ChartCard>
    </div>
  );
}
