import { useMemo, useState } from "react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export const AppointmentCalendar = ({ appointments = [], onSelectDate, selectedDate }) => {
  const [cursor, setCursor] = useState(() => new Date());

  const { days, label } = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let d = 1; d <= lastDate; d++) {
      const dStr = new Date(year, month, d).toISOString().split("T")[0];
      const count = appointments.filter(a => a.date === dStr).length;
      arr.push({ day: d, date: dStr, count });
    }
    return {
      days: arr,
      label: cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    };
  }, [cursor, appointments]);

  const shift = (n) => {
    const d = new Date(cursor);
    d.setMonth(d.getMonth() + n);
    setCursor(d);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="rounded-lg border border-border bg-card p-6" data-testid="appointment-calendar">
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="label-eyebrow">Calendar</span>
          <h3 className="font-display text-lg font-medium mt-1">{label}</h3>
        </div>
        <div className="flex gap-1">
          <Button variant="outline" size="icon" onClick={() => shift(-1)} data-testid="cal-prev">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => shift(1)} data-testid="cal-next">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="text-center text-[10px] tracking-[0.2em] uppercase font-bold text-muted-foreground py-1">{w}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <div key={i} />;
          const isToday = d.date === today;
          const isSelected = d.date === selectedDate;
          return (
            <button
              key={i}
              onClick={() => onSelectDate?.(d.date)}
              className={`relative aspect-square rounded-md text-sm transition-all flex flex-col items-center justify-center ${
                isSelected ? "bg-primary text-primary-foreground font-semibold ring-2 ring-primary" :
                isToday ? "bg-primary/10 text-primary font-semibold ring-1 ring-primary/30" :
                "hover:bg-muted text-foreground"
              }`}
              data-testid={`cal-day-${d.day}`}
            >
              <span>{d.day}</span>
              {d.count > 0 && (
                <span className={`absolute bottom-1 right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${isSelected ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/20 text-primary"}`}>
                  {d.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
