import { useEffect, useState } from "react";
import { api, SPECIALTIES } from "../../services/mockData";
import { DataTable } from "../../components/DataTable";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Plus, Trash2, Star } from "lucide-react";
import { toast } from "sonner";
import { initials, currency } from "../../utils/helpers";

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", specialty: "Cardiology", experience: 1, fee: 120 });

  const load = () => api.getDoctors().then(setDoctors);
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.addDoctor(form);
    toast.success(`${form.name} added to staff`);
    setOpen(false);
    setForm({ name: "", email: "", phone: "", specialty: "Cardiology", experience: 1, fee: 120 });
    load();
  };

  const toggleAvailable = async (d) => {
    await api.updateDoctor(d.id, { available: !d.available });
    load();
  };

  const remove = async (id) => {
    await api.deleteDoctor(id);
    toast.success("Doctor removed");
    load();
  };

  return (
    <div className="space-y-6" data-testid="manage-doctors">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <span className="label-eyebrow">Staff</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Manage Doctors</h2>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="add-doctor-btn"><Plus className="w-4 h-4 mr-2" /> Add Doctor</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">Add new doctor</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="label-eyebrow">Full name</Label>
                  <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="doc-name" />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Email</Label>
                  <Input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="doc-email" />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Phone</Label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} data-testid="doc-phone" />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Specialty</Label>
                  <Select value={form.specialty} onValueChange={(v) => setForm({ ...form, specialty: v })}>
                    <SelectTrigger data-testid="doc-specialty"><SelectValue /></SelectTrigger>
                    <SelectContent>{SPECIALTIES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Experience (yrs)</Label>
                  <Input type="number" min="0" value={form.experience} onChange={(e) => setForm({ ...form, experience: Number(e.target.value) })} />
                </div>
                <div className="space-y-1.5 col-span-2">
                  <Label className="label-eyebrow">Consultation fee ($)</Label>
                  <Input type="number" min="0" value={form.fee} onChange={(e) => setForm({ ...form, fee: Number(e.target.value) })} />
                </div>
              </div>
              <Button type="submit" className="w-full" data-testid="doc-save">Add Doctor</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        testId="doctors-table"
        searchableKeys={["name", "specialty", "email"]}
        rows={doctors}
        columns={[
          { key: "name", header: "Doctor", render: (r) => (
            <div className="flex items-center gap-3">
              <Avatar className="w-9 h-9"><AvatarImage src={r.avatar} /><AvatarFallback>{initials(r.name)}</AvatarFallback></Avatar>
              <div><div className="font-medium">{r.name}</div><div className="text-xs text-muted-foreground">{r.email}</div></div>
            </div>
          )},
          { key: "specialty", header: "Specialty" },
          { key: "experience", header: "Experience", render: (r) => <span className="mono text-sm">{r.experience}y</span> },
          { key: "rating", header: "Rating", render: (r) => <span className="inline-flex items-center gap-1 mono text-sm"><Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {r.rating}</span> },
          { key: "fee", header: "Fee", render: (r) => <span className="mono">{currency(r.fee)}</span> },
          { key: "available", header: "Available", render: (r) => (
            <Switch checked={r.available} onCheckedChange={() => toggleAvailable(r)} data-testid={`avail-${r.id}`} />
          )},
        ]}
        renderActions={(r) => (
          <Button variant="ghost" size="icon" onClick={() => remove(r.id)} className="text-rose-500" data-testid={`del-${r.id}`}>
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      />
    </div>
  );
}
