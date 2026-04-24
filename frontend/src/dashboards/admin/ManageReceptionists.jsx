import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { DataTable } from "../../components/DataTable";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function ManageReceptionists() {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", shift: "Morning" });

  const load = () => api.getReceptionists().then(setRows);
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.addReceptionist(form);
    toast.success(`${form.name} added`);
    setOpen(false);
    setForm({ name: "", email: "", phone: "", shift: "Morning" });
    load();
  };

  const toggleActive = async (r) => {
    await api.updateReceptionist(r.id, { active: !r.active });
    load();
  };

  const remove = async (id) => {
    await api.deleteReceptionist(id);
    toast.success("Receptionist removed");
    load();
  };

  return (
    <div className="space-y-6" data-testid="manage-receptionists">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <span className="label-eyebrow">Front Desk</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Manage Receptionists</h2>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button data-testid="add-rec-btn"><Plus className="w-4 h-4 mr-2" /> Add Receptionist</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle className="font-display">Add receptionist</DialogTitle></DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5"><Label className="label-eyebrow">Full name</Label><Input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div className="space-y-1.5"><Label className="label-eyebrow">Email</Label><Input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="space-y-1.5"><Label className="label-eyebrow">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                <div className="space-y-1.5 col-span-2">
                  <Label className="label-eyebrow">Shift</Label>
                  <Select value={form.shift} onValueChange={(v) => setForm({ ...form, shift: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{["Morning","Evening","Night"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full">Add Receptionist</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        testId="receptionists-table"
        searchableKeys={["name", "email"]}
        rows={rows}
        columns={[
          { key: "name", header: "Name", render: (r) => <div><div className="font-medium">{r.name}</div><div className="text-xs text-muted-foreground">{r.email}</div></div> },
          { key: "phone", header: "Phone", render: (r) => <span className="mono text-sm">{r.phone}</span> },
          { key: "shift", header: "Shift" },
          { key: "active", header: "Active", render: (r) => <Switch checked={r.active} onCheckedChange={() => toggleActive(r)} data-testid={`active-${r.id}`} /> },
        ]}
        renderActions={(r) => (
          <Button variant="ghost" size="icon" onClick={() => remove(r.id)} className="text-rose-500" data-testid={`del-rec-${r.id}`}>
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      />
    </div>
  );
}
