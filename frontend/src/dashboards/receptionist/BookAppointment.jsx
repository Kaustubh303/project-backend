import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { CalendarDays, CheckCircle2, ChevronRight, Stethoscope, Clock } from "lucide-react";
import { toast } from "sonner";

export default function ReceptionBookAppointment() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ patientId: "", doctorId: "", date: "", time: "", reason: "" });
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    api.getPatients().then(setPatients);
    api.getDoctors().then(setDoctors);
  }, []);

  const slots = api.getTimeSlots();
  const doctor = doctors.find(d => d.id === form.doctorId);
  const patient = patients.find(p => p.id === form.patientId);

  const book = async () => {
    const appt = await api.bookAppointment(form);
    toast.success("Appointment booked");
    setSuccess(appt);
    setStep(4);
  };

  const reset = () => {
    setSuccess(null);
    setForm({ patientId: "", doctorId: "", date: "", time: "", reason: "" });
    setStep(1);
  };

  return (
    <div className="space-y-6 max-w-4xl" data-testid="reception-book">
      <div>
        <span className="label-eyebrow">Scheduling</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Book appointment</h2>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2 flex-wrap">
        {["Patient & Doctor", "Date & Time", "Confirm", "Done"].map((label, i) => {
          const n = i + 1;
          return (
            <div key={n} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-medium ${
                step >= n ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>{n}</div>
              <span className={`text-sm ${step >= n ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
              {n < 4 && <ChevronRight className="w-4 h-4 text-muted-foreground mx-1" />}
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label className="label-eyebrow">Patient</Label>
              <Select value={form.patientId} onValueChange={v => setForm({ ...form, patientId: v })}>
                <SelectTrigger data-testid="book-patient"><SelectValue placeholder="Select patient" /></SelectTrigger>
                <SelectContent>{patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="label-eyebrow">Doctor</Label>
              <div className="grid md:grid-cols-2 gap-2">
                {doctors.map(d => (
                  <button
                    key={d.id}
                    type="button"
                    disabled={!d.available}
                    onClick={() => setForm({ ...form, doctorId: d.id })}
                    className={`text-left p-3 rounded-md border transition-all ${
                      form.doctorId === d.id ? "border-primary bg-primary/5 ring-1 ring-primary/30" : "border-border hover:border-primary/40"
                    } ${!d.available ? "opacity-50 cursor-not-allowed" : ""}`}
                    data-testid={`pick-doc-${d.id}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                        <Stethoscope className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">{d.name}</div>
                        <div className="text-xs text-muted-foreground">{d.specialty} · ${d.fee}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!form.patientId || !form.doctorId} data-testid="book-next-1">Next <ChevronRight className="w-4 h-4 ml-1" /></Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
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
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm({ ...form, time: t })}
                    className={`py-2 rounded-md mono text-sm transition-all ${
                      form.time === t ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/70 text-foreground"
                    }`}
                    data-testid={`slot-${t}`}
                  >{t}</button>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)} disabled={!form.date || !form.time} data-testid="book-next-2">Review <ChevronRight className="w-4 h-4 ml-1" /></Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="rounded-md border border-border bg-muted/30 p-5 space-y-3 text-sm">
              <div className="flex justify-between"><span className="label-eyebrow">Patient</span><span className="font-medium">{patient?.name}</span></div>
              <div className="flex justify-between"><span className="label-eyebrow">Doctor</span><span className="font-medium">{doctor?.name}</span></div>
              <div className="flex justify-between"><span className="label-eyebrow">Specialty</span><span>{doctor?.specialty}</span></div>
              <div className="flex justify-between"><span className="label-eyebrow">Date & time</span><span className="mono">{form.date} · {form.time}</span></div>
              <div className="flex justify-between"><span className="label-eyebrow">Reason</span><span className="text-right max-w-[60%]">{form.reason || "—"}</span></div>
              <div className="flex justify-between pt-2 border-t border-border"><span className="label-eyebrow">Fee</span><span className="font-display text-lg">${doctor?.fee}</span></div>
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button onClick={book} data-testid="book-confirm"><CalendarDays className="w-4 h-4 mr-2" /> Confirm booking</Button>
            </div>
          </div>
        )}

        {step === 4 && success && (
          <div className="text-center py-8 space-y-4" data-testid="book-success">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-emerald-500" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-medium">Appointment confirmed</h3>
              <p className="text-muted-foreground text-sm mt-1">Token <span className="mono font-bold text-primary">{success.token}</span> has been issued.</p>
            </div>
            <Button onClick={reset}>Book another</Button>
          </div>
        )}
      </div>
    </div>
  );
}
