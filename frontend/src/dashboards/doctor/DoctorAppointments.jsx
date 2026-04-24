import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { useAuth } from "../../context/AuthContext";
import { DataTable } from "../../components/DataTable";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { statusColors, formatDate } from "../../utils/helpers";
import { Eye, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function DoctorAppointments() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = () => api.getAppointments({ doctorId: user.id }).then(setRows);
  useEffect(() => { load(); }, [user.id]);

  const complete = async (id) => {
    await api.updateAppointment(id, { status: "completed" });
    toast.success("Appointment marked complete");
    load();
  };

  return (
    <div className="space-y-6" data-testid="doctor-appointments">
      <div>
        <span className="label-eyebrow">Schedule</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">All Appointments</h2>
      </div>

      <DataTable
        testId="doc-appt-table"
        searchableKeys={["patientName", "reason", "status"]}
        rows={rows}
        columns={[
          { key: "date", header: "Date", render: (r) => <div><div className="font-medium">{formatDate(r.date)}</div><div className="text-xs text-muted-foreground mono">{r.time}</div></div> },
          { key: "patientName", header: "Patient" },
          { key: "reason", header: "Reason" },
          { key: "token", header: "Token", render: (r) => <span className="mono text-sm">{r.token}</span> },
          { key: "status", header: "Status", render: (r) => <Badge variant="outline" className={statusColors[r.status]}>{r.status}</Badge> },
        ]}
        renderActions={(r) => (
          <div className="flex gap-1 justify-end">
            <Button variant="ghost" size="icon" onClick={() => setSelected(r)} data-testid={`view-${r.id}`}><Eye className="w-4 h-4" /></Button>
            {r.status !== "completed" && r.status !== "cancelled" && (
              <Button variant="ghost" size="icon" className="text-emerald-600" onClick={() => complete(r.id)} data-testid={`complete-${r.id}`}>
                <CheckCircle2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
      />

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-display">Patient details</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><div className="label-eyebrow mb-1">Patient</div><div className="font-medium">{selected.patientName}</div></div>
                <div><div className="label-eyebrow mb-1">Token</div><div className="mono">{selected.token}</div></div>
                <div><div className="label-eyebrow mb-1">Date</div><div>{formatDate(selected.date)}</div></div>
                <div><div className="label-eyebrow mb-1">Time</div><div className="mono">{selected.time}</div></div>
              </div>
              <div>
                <div className="label-eyebrow mb-1">Reason</div>
                <p className="text-muted-foreground">{selected.reason}</p>
              </div>
              <div>
                <div className="label-eyebrow mb-1">Status</div>
                <Badge variant="outline" className={statusColors[selected.status]}>{selected.status}</Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
