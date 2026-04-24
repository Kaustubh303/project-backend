import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/mockData";
import { DataTable } from "../../components/DataTable";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../../components/ui/alert-dialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { statusColors, formatDate } from "../../utils/helpers";
import { Ban, CalendarClock } from "lucide-react";
import { toast } from "sonner";

export default function AppointmentHistory() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [reschedule, setReschedule] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  const load = () => api.getAppointments({ patientId: user.id }).then(setRows);
  useEffect(() => { load(); }, [user.id]);

  const cancel = async (id) => {
    await api.cancelAppointment(id);
    toast.success("Appointment cancelled");
    load();
  };

  const doReschedule = async () => {
    if (!newDate || !newTime) { toast.error("Pick a new date and time"); return; }
    await api.updateAppointment(reschedule.id, { date: newDate, time: newTime, status: "confirmed" });
    toast.success("Appointment rescheduled");
    setReschedule(null);
    setNewDate(""); setNewTime("");
    load();
  };

  return (
    <div className="space-y-6" data-testid="appt-history">
      <div>
        <span className="label-eyebrow">Your care</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Appointment history</h2>
      </div>

      <DataTable
        testId="history-table"
        searchableKeys={["doctorName", "specialty", "status"]}
        rows={rows}
        columns={[
          { key: "date", header: "Date", render: (r) => <div><div className="font-medium">{formatDate(r.date)}</div><div className="text-xs mono text-muted-foreground">{r.time}</div></div> },
          { key: "doctorName", header: "Doctor", render: (r) => <div><div className="font-medium">{r.doctorName}</div><div className="text-xs text-muted-foreground">{r.specialty}</div></div> },
          { key: "reason", header: "Reason" },
          { key: "token", header: "Token", render: (r) => <span className="mono text-sm">{r.token}</span> },
          { key: "status", header: "Status", render: (r) => <Badge variant="outline" className={statusColors[r.status]}>{r.status}</Badge> },
        ]}
        renderActions={(r) => (
          <div className="flex gap-1 justify-end">
            {(r.status === "confirmed" || r.status === "pending") && (
              <>
                <Button variant="ghost" size="icon" onClick={() => setReschedule(r)} data-testid={`resch-${r.id}`}>
                  <CalendarClock className="w-4 h-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-rose-500" data-testid={`cancel-${r.id}`}>
                      <Ban className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Cancel this appointment?</AlertDialogTitle>
                      <AlertDialogDescription>This will notify your clinician. You can book another any time.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep it</AlertDialogCancel>
                      <AlertDialogAction onClick={() => cancel(r.id)}>Yes, cancel</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </>
            )}
          </div>
        )}
      />

      <Dialog open={!!reschedule} onOpenChange={() => setReschedule(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-display">Reschedule appointment</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5"><Label className="label-eyebrow">New date</Label><Input type="date" value={newDate} min={new Date().toISOString().split("T")[0]} onChange={e => setNewDate(e.target.value)} data-testid="re-date" /></div>
            <div className="space-y-1.5"><Label className="label-eyebrow">New time</Label><Input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} data-testid="re-time" /></div>
            <Button onClick={doReschedule} data-testid="re-save" className="w-full">Reschedule</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
