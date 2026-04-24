import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { initials, currency } from "../../utils/helpers";
import { Star } from "lucide-react";

export default function DoctorAvailability() {
  const [doctors, setDoctors] = useState([]);
  useEffect(() => { api.getDoctors().then(setDoctors); }, []);

  return (
    <div className="space-y-6" data-testid="doc-availability">
      <div>
        <span className="label-eyebrow">Directory</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Doctor availability</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map(d => (
          <div key={d.id} className="rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/40 hover:-translate-y-0.5" data-testid={`doc-${d.id}`}>
            <div className="flex items-start gap-3">
              <Avatar className="w-14 h-14 ring-2 ring-border"><AvatarImage src={d.avatar} /><AvatarFallback>{initials(d.name)}</AvatarFallback></Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 justify-between">
                  <span className="font-medium truncate">{d.name}</span>
                  <Badge variant="outline" className={d.available ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" : "border-rose-500/30 text-rose-600 dark:text-rose-400 bg-rose-500/10"}>
                    {d.available ? "Available" : "Away"}
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{d.specialty}</div>
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className="inline-flex items-center gap-1"><Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {d.rating}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="mono">{currency(d.fee)}</span>
                  <span className="text-muted-foreground">·</span>
                  <span>{d.experience}y exp</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
