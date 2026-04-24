import { useState } from "react";
import { Switch } from "../../components/ui/switch";
import { Button } from "../../components/ui/button";
import { toast } from "sonner";
import { Clock, Calendar } from "lucide-react";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const SLOTS = ["09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00","16:30"];

export default function Availability() {
  const [available, setAvailable] = useState(true);
  const [schedule, setSchedule] = useState(() => {
    const init = {};
    DAYS.forEach((d) => { init[d] = d !== "Sunday"; });
    return init;
  });
  const [slots, setSlots] = useState(() => {
    const s = {};
    SLOTS.forEach(t => { s[t] = !["14:00","14:30"].includes(t); });
    return s;
  });

  const toggleDay = (d) => setSchedule(x => ({ ...x, [d]: !x[d] }));
  const toggleSlot = (t) => setSlots(x => ({ ...x, [t]: !x[t] }));

  const save = () => toast.success("Availability updated");

  return (
    <div className="space-y-6 max-w-4xl" data-testid="availability">
      <div>
        <span className="label-eyebrow">Scheduler</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Availability</h2>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 flex items-center justify-between">
        <div>
          <div className="font-display text-lg font-medium">Accepting appointments</div>
          <p className="text-sm text-muted-foreground mt-0.5">Toggle off to pause new bookings</p>
        </div>
        <Switch checked={available} onCheckedChange={setAvailable} className="scale-125" data-testid="avail-toggle" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="label-eyebrow">Weekly schedule</span>
          </div>
          <div className="space-y-3">
            {DAYS.map((d) => (
              <div key={d} className="flex items-center justify-between">
                <span className="text-sm">{d}</span>
                <Switch checked={schedule[d]} onCheckedChange={() => toggleDay(d)} data-testid={`day-${d}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="w-4 h-4 text-primary" />
            <span className="label-eyebrow">Time slots</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {SLOTS.map(t => (
              <button
                key={t}
                type="button"
                onClick={() => toggleSlot(t)}
                className={`py-2 rounded-md text-sm mono transition-all ${
                  slots[t] ? "bg-primary/10 text-primary ring-1 ring-primary/30" : "bg-muted text-muted-foreground ring-1 ring-border line-through"
                }`}
                data-testid={`slot-${t}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button onClick={save} data-testid="save-avail">Save availability</Button>
    </div>
  );
}
