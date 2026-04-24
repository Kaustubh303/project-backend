import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
} from "recharts";

const tooltipStyle = {
  contentStyle: {
    background: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
    fontSize: "12px",
    padding: "8px 12px",
  },
  labelStyle: { color: "hsl(var(--muted-foreground))", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em" },
  itemStyle: { color: "hsl(var(--foreground))" },
};

const axisStyle = { fontSize: 11, fill: "hsl(var(--muted-foreground))" };
const gridStroke = "hsl(var(--border))";

export const ChartCard = ({ title, subtitle, children, action, height = 280, testId }) => (
  <div className="rounded-lg border border-border bg-card p-6" data-testid={testId}>
    <div className="flex items-start justify-between mb-4">
      <div>
        {subtitle && <span className="label-eyebrow">{subtitle}</span>}
        <h3 className="font-display text-base sm:text-lg font-medium mt-1">{title}</h3>
      </div>
      {action}
    </div>
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>{children}</ResponsiveContainer>
    </div>
  </div>
);

export const LineChartView = ({ data, xKey, series }) => (
  <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />
    <XAxis dataKey={xKey} tick={axisStyle} tickLine={false} axisLine={false} />
    <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
    <Tooltip {...tooltipStyle} />
    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" />
    {series.map((s, i) => (
      <Line key={s.key} type="monotone" dataKey={s.key} stroke={s.color || `hsl(var(--chart-${i + 1}))`} strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} name={s.label} />
    ))}
  </LineChart>
);

export const BarChartView = ({ data, xKey, series, stacked = false }) => (
  <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />
    <XAxis dataKey={xKey} tick={axisStyle} tickLine={false} axisLine={false} />
    <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
    <Tooltip {...tooltipStyle} cursor={{ fill: "hsl(var(--muted) / 0.4)" }} />
    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" />
    {series.map((s, i) => (
      <Bar key={s.key} dataKey={s.key} stackId={stacked ? "a" : undefined} fill={s.color || `hsl(var(--chart-${i + 1}))`} radius={stacked ? 0 : [6, 6, 0, 0]} name={s.label} />
    ))}
  </BarChart>
);

export const AreaChartView = ({ data, xKey, series }) => (
  <AreaChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
    <defs>
      {series.map((s, i) => (
        <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={s.color || `hsl(var(--chart-${i + 1}))`} stopOpacity={0.45} />
          <stop offset="100%" stopColor={s.color || `hsl(var(--chart-${i + 1}))`} stopOpacity={0} />
        </linearGradient>
      ))}
    </defs>
    <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" vertical={false} />
    <XAxis dataKey={xKey} tick={axisStyle} tickLine={false} axisLine={false} />
    <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
    <Tooltip {...tooltipStyle} />
    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" />
    {series.map((s, i) => (
      <Area key={s.key} type="monotone" dataKey={s.key} stroke={s.color || `hsl(var(--chart-${i + 1}))`} fill={`url(#grad-${s.key})`} strokeWidth={2.5} name={s.label} />
    ))}
  </AreaChart>
);

const PIE_COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-3))", "hsl(var(--chart-2))", "hsl(var(--chart-5))", "hsl(var(--chart-4))"];

export const PieChartView = ({ data, dataKey = "value", nameKey = "name" }) => (
  <PieChart>
    <Tooltip {...tooltipStyle} />
    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" />
    <Pie data={data} dataKey={dataKey} nameKey={nameKey} innerRadius={55} outerRadius={90} paddingAngle={3} strokeWidth={0}>
      {data.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
    </Pie>
  </PieChart>
);
