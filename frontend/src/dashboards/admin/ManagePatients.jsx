import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { DataTable } from "../../components/DataTable";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "../../utils/helpers";

export default function ManagePatients() {
  const [patients, setPatients] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", age: 30, gender: "Female", bloodGroup: "O+" });

  const load = () => api.getPatients().then(setPatients);
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.addPatient(form);
    toast.success(`${form.name} registered`);
    setOpen(false);
    setForm({ name: "", email: "", phone: "", age: 30, gender: "Female", bloodGroup: "O+" });
    load();
  };

  const remove = async (id) => {
    await api.deletePatient(id);
    toast.success("Patient removed");
    load();
  };

  return (
    <div className="space-y-6" data-testid="manage-patients">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <span className="label-eyebrow">Directory</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Manage Patients</h2>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button data-testid="add-patient-btn"><Plus className="w-4 h-4 mr-2" /> Add Patient</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle className="font-display">Register patient</DialogTitle></DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="label-eyebrow">Full name</Label>
                  <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Email</Label>
                  <Input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Phone</Label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Age</Label>
                  <Input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: Number(e.target.value) })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Gender</Label>
                  <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5 col-span-2">
                  <Label className="label-eyebrow">Blood group</Label>
                  <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{["O+","O-","A+","A-","B+","B-","AB+","AB-"].map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full">Register patient</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        testId="patients-table"
        searchableKeys={["name", "email", "phone"]}
        rows={patients}
        columns={[
          { key: "name", header: "Patient", render: (r) => <div><div className="font-medium">{r.name}</div><div className="text-xs text-muted-foreground">{r.email}</div></div> },
          { key: "phone", header: "Phone", render: (r) => <span className="mono text-sm">{r.phone}</span> },
          { key: "age", header: "Age / Gender", render: (r) => <span>{r.age} · {r.gender}</span> },
          { key: "bloodGroup", header: "Blood", render: (r) => <span className="mono text-sm">{r.bloodGroup}</span> },
          { key: "lastVisit", header: "Last visit", render: (r) => formatDate(r.lastVisit) },
        ]}
        renderActions={(r) => (
          <Button variant="ghost" size="icon" onClick={() => remove(r.id)} className="text-rose-500" data-testid={`del-pat-${r.id}`}>
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      />
    </div>
  );
}
