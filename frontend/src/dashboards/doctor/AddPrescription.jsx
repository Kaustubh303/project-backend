import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Plus, X, Save, Pill } from "lucide-react";
import { toast } from "sonner";

export default function AddPrescription() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [meds, setMeds] = useState([{ name: "", dosage: "", frequency: "", duration: "" }]);

  useEffect(() => { api.getPatients().then(setPatients); }, []);

  const updateMed = (i, field, value) => setMeds(m => m.map((x, idx) => idx === i ? { ...x, [field]: value } : x));
  const addMed = () => setMeds(m => [...m, { name: "", dosage: "", frequency: "", duration: "" }]);
  const removeMed = (i) => setMeds(m => m.filter((_, idx) => idx !== i));

  const submit = async (e) => {
    e.preventDefault();
    if (!patientId || !diagnosis) { toast.error("Select patient and add diagnosis"); return; }
    const patient = patients.find(p => p.id === patientId);
    await api.addPrescription({
      patientId, patientName: patient?.name,
      doctorId: user.id, doctorName: user.name,
      diagnosis, notes, medicines: meds.filter(m => m.name),
    });
    toast.success("Prescription created");
    setPatientId(""); setDiagnosis(""); setNotes("");
    setMeds([{ name: "", dosage: "", frequency: "", duration: "" }]);
  };

  return (
    <div className="space-y-6 max-w-3xl" data-testid="add-prescription">
      <div>
        <span className="label-eyebrow">New Prescription</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Create prescription</h2>
      </div>

      <form onSubmit={submit} className="rounded-lg border border-border bg-card p-6 space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="label-eyebrow">Patient</Label>
            <Select value={patientId} onValueChange={setPatientId}>
              <SelectTrigger data-testid="rx-patient"><SelectValue placeholder="Choose patient" /></SelectTrigger>
              <SelectContent>{patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="label-eyebrow">Diagnosis</Label>
            <Input value={diagnosis} onChange={e => setDiagnosis(e.target.value)} placeholder="e.g. Mild hypertension" data-testid="rx-diagnosis" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="label-eyebrow">Medicines</Label>
            <Button type="button" variant="outline" size="sm" onClick={addMed} data-testid="add-med">
              <Plus className="w-3.5 h-3.5 mr-1" /> Add medicine
            </Button>
          </div>
          {meds.map((m, i) => (
            <div key={i} className="flex items-start gap-2 p-3 rounded-md border border-border bg-muted/30">
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <Pill className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2">
                <Input placeholder="Name (e.g. Amlodipine 5mg)" value={m.name} onChange={e => updateMed(i, "name", e.target.value)} />
                <Input placeholder="Dosage" value={m.dosage} onChange={e => updateMed(i, "dosage", e.target.value)} />
                <Input placeholder="Frequency" value={m.frequency} onChange={e => updateMed(i, "frequency", e.target.value)} />
                <Input placeholder="Duration" value={m.duration} onChange={e => updateMed(i, "duration", e.target.value)} />
              </div>
              {meds.length > 1 && (
                <Button type="button" variant="ghost" size="icon" onClick={() => removeMed(i)} className="text-rose-500">
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <Label className="label-eyebrow">Notes</Label>
          <Textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Additional guidance..." data-testid="rx-notes" />
        </div>

        <Button type="submit" className="w-full sm:w-auto" data-testid="rx-save">
          <Save className="w-4 h-4 mr-2" /> Save prescription
        </Button>
      </form>
    </div>
  );
}
