import { useState } from "react";
import { api } from "../../services/mockData";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";

export default function PatientRegistration() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", age: "", gender: "Female",
    bloodGroup: "O+", address: "", emergencyContact: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) { toast.error("Name and email required"); return; }
    const p = await api.addPatient({ ...form, age: Number(form.age) || 0 });
    toast.success(`${p.name} registered · ID ${p.id}`);
    setForm({ name: "", email: "", phone: "", age: "", gender: "Female", bloodGroup: "O+", address: "", emergencyContact: "" });
  };

  return (
    <div className="space-y-6 max-w-3xl" data-testid="patient-register">
      <div>
        <span className="label-eyebrow">Intake</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Register patient</h2>
      </div>

      <form onSubmit={submit} className="rounded-lg border border-border bg-card p-6 space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2 space-y-1.5"><Label className="label-eyebrow">Full name *</Label><Input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} data-testid="reg-name" /></div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Email *</Label><Input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} data-testid="reg-email" /></div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Age</Label><Input type="number" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} /></div>
          <div className="space-y-1.5">
            <Label className="label-eyebrow">Gender</Label>
            <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{["Female","Male","Other"].map(x => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="label-eyebrow">Blood group</Label>
            <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{["O+","O-","A+","A-","B+","B-","AB+","AB-"].map(x => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Emergency contact</Label><Input value={form.emergencyContact} onChange={e => setForm({ ...form, emergencyContact: e.target.value })} placeholder="Name · Phone" /></div>
          <div className="md:col-span-2 space-y-1.5"><Label className="label-eyebrow">Address</Label><Textarea rows={2} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
        </div>
        <Button type="submit" data-testid="reg-submit"><UserPlus className="w-4 h-4 mr-2" /> Register patient</Button>
      </form>
    </div>
  );
}
