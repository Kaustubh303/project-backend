import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { useAuth } from "../../context/AuthContext";
import { DataTable } from "../../components/DataTable";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { PrescriptionModal } from "../../components/PrescriptionModal";
import { statusColors, formatDate } from "../../utils/helpers";
import { Eye } from "lucide-react";

export default function PrescriptionHistory() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => { api.getPrescriptions({ doctorId: user.id }).then(setRows); }, [user.id]);

  return (
    <div className="space-y-6" data-testid="rx-history">
      <div>
        <span className="label-eyebrow">Records</span>
        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Prescription history</h2>
      </div>

      <DataTable
        testId="rx-table"
        searchableKeys={["patientName", "diagnosis"]}
        rows={rows}
        columns={[
          { key: "id", header: "ID", render: (r) => <span className="mono text-sm">{r.id}</span> },
          { key: "patientName", header: "Patient" },
          { key: "diagnosis", header: "Diagnosis" },
          { key: "date", header: "Date", render: (r) => formatDate(r.date) },
          { key: "status", header: "Status", render: (r) => <Badge variant="outline" className={statusColors[r.status]}>{r.status}</Badge> },
        ]}
        renderActions={(r) => (
          <Button variant="ghost" size="icon" onClick={() => setSelected(r)} data-testid={`view-rx-${r.id}`}>
            <Eye className="w-4 h-4" />
          </Button>
        )}
      />

      <PrescriptionModal open={!!selected} onClose={() => setSelected(null)} prescription={selected} />
    </div>
  );
}
