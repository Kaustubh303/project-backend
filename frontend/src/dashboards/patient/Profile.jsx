import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { initials } from "../../utils/helpers";
import { toast } from "sonner";
import { Save } from "lucide-react";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    dob: user.dob || "",
    gender: user.gender || "Female",
    bloodGroup: user.bloodGroup || "O+",
    address: user.address || "",
    allergies: user.allergies || "",
  });

  const save = (e) => {
    e.preventDefault();
    updateProfile(form);
    toast.success("Profile updated");
  };

  return (
    <div className="space-y-6 max-w-3xl" data-testid="profile-page">
      <div>
        <span className="label-eyebrow">Account</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Profile</h2>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 flex items-center gap-4">
        <Avatar className="w-20 h-20 ring-2 ring-border"><AvatarImage src={user.avatar} /><AvatarFallback>{initials(user.name)}</AvatarFallback></Avatar>
        <div>
          <div className="font-display text-lg font-medium">{user.name}</div>
          <div className="text-sm text-muted-foreground">{user.email}</div>
          <div className="text-xs text-muted-foreground mt-1 mono">Patient ID · {user.id}</div>
        </div>
      </div>

      <form onSubmit={save} className="rounded-lg border border-border bg-card p-6 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5"><Label className="label-eyebrow">Full name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} data-testid="pf-name" /></div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Email</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} data-testid="pf-email" /></div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="space-y-1.5"><Label className="label-eyebrow">Date of birth</Label><Input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} /></div>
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
          <div className="md:col-span-2 space-y-1.5"><Label className="label-eyebrow">Address</Label><Textarea rows={2} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
          <div className="md:col-span-2 space-y-1.5"><Label className="label-eyebrow">Allergies / notes</Label><Textarea rows={2} value={form.allergies} onChange={e => setForm({ ...form, allergies: e.target.value })} placeholder="e.g. Penicillin" /></div>
        </div>
        <Button type="submit" data-testid="pf-save"><Save className="w-4 h-4 mr-2" /> Save changes</Button>
      </form>
    </div>
  );
}
