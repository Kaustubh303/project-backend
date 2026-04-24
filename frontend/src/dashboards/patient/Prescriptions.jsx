import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/mockData";
import { DataTable } from "../../components/DataTable";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { PrescriptionModal } from "../../components/PrescriptionModal";
import { statusColors, formatDate } from "../../utils/helpers";
import { Eye, Download } from "lucide-react";
import { toast } from "sonner";

export default function Prescriptions() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => { api.getPrescriptions({ patientId: user.id }).then(setRows); }, [user.id]);

  return (
    <div className="space-y-6" data-testid="p-rx">
      <div>
        <span className="label-eyebrow">Medications</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Your prescriptions</h2>
      </div>

      <DataTable
        testId="p-rx-table"
        searchableKeys={["doctorName", "diagnosis"]}
        rows={rows}
        columns={[
          { key: "id", header: "ID", render: (r) => <span className="mono text-sm">{r.id}</span> },
          { key: "diagnosis", header: "Diagnosis" },
          { key: "doctorName", header: "Doctor" },
          { key: "date", header: "Date", render: (r) => formatDate(r.date) },
          { key: "status", header: "Status", render: (r) => <Badge variant="outline" className={statusColors[r.status]}>{r.status}</Badge> },
        ]}
        renderActions={(r) => (
          <div className="flex gap-1 justify-end">
            <Button variant="ghost" size="icon" onClick={() => setSelected(r)} data-testid={`p-view-${r.id}`}><Eye className="w-4 h-4" /></Button>
            <Button variant="ghost" size="icon" className="text-primary" onClick={() => toast.success("Prescription download started")} data-testid={`p-dl-${r.id}`}>
              <Download className="w-4 h-4" />
            </Button>
          </div>
        )}
      />

      <PrescriptionModal open={!!selected} onClose={() => setSelected(null)} prescription={selected} />
    </div>
  );
}
