import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/mockData";
import { useNotifications } from "../../context/NotificationContext";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { CalendarDays, CheckCircle2, ChevronRight, Stethoscope, Clock, Search, Star } from "lucide-react";
import { toast } from "sonner";
import { initials, currency } from "../../utils/helpers";

export default function PatientBookAppointment() {
  const { user } = useAuth();
  const { push } = useNotifications();
  const [doctors, setDoctors] = useState([]);
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ doctorId: "", date: "", time: "", reason: "" });
  const [success, setSuccess] = useState(null);

  useEffect(() => { api.getDoctors().then(setDoctors); }, []);

  const slots = api.getTimeSlots();
  const doctor = doctors.find(d => d.id === form.doctorId);

  const filtered = doctors
    .filter(d => d.available)
    .filter(d => !q || d.name.toLowerCase().includes(q.toLowerCase()) || d.specialty.toLowerCase().includes(q.toLowerCase()))
    .filter(d => !specialty || d.specialty === specialty);

  const specialties = [...new Set(doctors.map(d => d.specialty))];

  const book = async () => {
    const appt = await api.bookAppointment({
      ...form,
      patientId: user.id,
      patientName: user.name,
    });
    push({ title: "Appointment confirmed", body: `${doctor.name} · ${form.date} at ${form.time}`, type: "success", channel: "email" });
    toast.success("Appointment booked");
    setSuccess(appt);
    setStep(4);
  };

  const reset = () => { setSuccess(null); setForm({ doctorId: "", date: "", time: "", reason: "" }); setStep(1); };

  return (
    <div className="space-y-6 max-w-5xl" data-testid="patient-book">
      <div>
        <span className="label-eyebrow">New appointment</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Book an appointment</h2>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {["Select doctor", "Date & time", "Confirm", "Done"].map((label, i) => {
          const n = i + 1;
          return (
            <div key={n} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-medium ${step >= n ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{n}</div>
              <span className={`text-sm ${step >= n ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
              {n < 4 && <ChevronRight className="w-4 h-4 text-muted-foreground mx-1" />}
            </div>
          );
        })}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search doctor or specialty..." value={q} onChange={e => setQ(e.target.value)} className="pl-9 h-11" data-testid="doc-search" />
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              <button onClick={() => setSpecialty("")} className={`px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${specialty === "" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>All</button>
              {specialties.map(s => (
                <button key={s} onClick={() => setSpecialty(s)} className={`px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${specialty === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>{s}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map(d => (
              <button
                key={d.id}
                type="button"
                onClick={() => { setForm({ ...form, doctorId: d.id }); setStep(2); }}
                className="text-left rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-md"
                data-testid={`pick-doc-${d.id}`}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="w-12 h-12 ring-2 ring-border"><AvatarImage src={d.avatar} /><AvatarFallback>{initials(d.name)}</AvatarFallback></Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{d.name}</div>
                    <div className="text-xs text-muted-foreground">{d.specialty}</div>
                    <div className="flex items-center gap-2 mt-2 text-xs">
                      <span className="inline-flex items-center gap-1"><Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {d.rating}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className="mono font-medium text-primary">{currency(d.fee)}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && doctor && (
        <div className="rounded-lg border border-border bg-card p-6 space-y-5">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12"><AvatarImage src={doctor.avatar} /><AvatarFallback>{initials(doctor.name)}</AvatarFallback></Avatar>
            <div>
              <div className="font-medium">{doctor.name}</div>
              <div className="text-xs text-muted-foreground">{doctor.specialty}</div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="label-eyebrow">Date</Label>
              <Input type="date" value={form.date} min={new Date().toISOString().split("T")[0]} onChange={e => setForm({ ...form, date: e.target.value })} data-testid="book-date" />
            </div>
            <div className="space-y-1.5">
              <Label className="label-eyebrow">Reason</Label>
              <Input value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} placeholder="Short description" data-testid="book-reason" />
            </div>
          </div>
          <div>
            <Label className="label-eyebrow mb-2 inline-block"><Clock className="w-3 h-3 inline mr-1" /> Time slot</Label>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
              {slots.map(t => (
                <button key={t} type="button" onClick={() => setForm({ ...form, time: t })}
                  className={`py-2 rounded-md mono text-sm transition-all ${form.time === t ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/70"}`}
                  data-testid={`slot-${t}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={() => setStep(3)} disabled={!form.date || !form.time} data-testid="book-review">Review <ChevronRight className="w-4 h-4 ml-1" /></Button>
          </div>
        </div>
      )}

      {step === 3 && doctor && (
        <div className="rounded-lg border border-border bg-card p-6 space-y-5">
          <div className="rounded-md border border-border bg-muted/30 p-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="label-eyebrow">Doctor</span><span className="font-medium">{doctor.name}</span></div>
            <div className="flex justify-between"><span className="label-eyebrow">Specialty</span><span>{doctor.specialty}</span></div>
            <div className="flex justify-between"><span className="label-eyebrow">Date & time</span><span className="mono">{form.date} · {form.time}</span></div>
            <div className="flex justify-between"><span className="label-eyebrow">Reason</span><span className="text-right max-w-[60%]">{form.reason || "—"}</span></div>
            <div className="flex justify-between pt-2 border-t border-border"><span className="label-eyebrow">Fee</span><span className="font-display text-lg">{currency(doctor.fee)}</span></div>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button onClick={book} data-testid="book-confirm"><CalendarDays className="w-4 h-4 mr-2" /> Confirm</Button>
          </div>
        </div>
      )}

      {step === 4 && success && (
        <div className="rounded-lg border border-border bg-card p-10 text-center space-y-4" data-testid="book-success">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7 text-emerald-500" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-medium">Appointment confirmed</h3>
            <p className="text-muted-foreground text-sm mt-1">Token <span className="mono font-bold text-primary">{success.token}</span> · You will receive confirmation by email.</p>
          </div>
          <Button onClick={reset}>Book another</Button>
        </div>
      )}
    </div>
  );
}
