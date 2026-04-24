import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Download, Printer, Pill, Activity } from "lucide-react";
import { formatDate } from "../utils/helpers";

export const PrescriptionModal = ({ open, onClose, prescription }) => {
  if (!prescription) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="prescription-modal">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Prescription Preview</DialogTitle>
        </DialogHeader>

        <div className="rounded-lg border border-border bg-card p-6 space-y-6">
          <div className="flex items-start justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-display font-semibold">MediVault Clinic</div>
                <div className="text-xs text-muted-foreground">Prescription · {prescription.id}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="label-eyebrow">Issued</div>
              <div className="text-sm mt-1">{formatDate(prescription.date)}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="label-eyebrow mb-1">Patient</div>
              <div className="font-medium">{prescription.patientName}</div>
            </div>
            <div>
              <div className="label-eyebrow mb-1">Doctor</div>
              <div className="font-medium">{prescription.doctorName}</div>
            </div>
            <div className="col-span-2">
              <div className="label-eyebrow mb-1">Diagnosis</div>
              <div className="font-medium">{prescription.diagnosis}</div>
            </div>
          </div>

          <div>
            <div className="label-eyebrow mb-3">Medicines</div>
            <div className="space-y-2">
              {prescription.medicines.map((m, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-md border border-border bg-muted/30">
                  <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <Pill className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    <div className="font-medium col-span-2 md:col-span-1">{m.name}</div>
                    <div className="text-muted-foreground">{m.dosage}</div>
                    <div className="text-muted-foreground">{m.frequency}</div>
                    <div className="text-muted-foreground">{m.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {prescription.notes && (
            <div>
              <div className="label-eyebrow mb-1">Notes</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{prescription.notes}</p>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => window.print()} data-testid="print-prescription">
            <Printer className="w-4 h-4 mr-2" /> Print
          </Button>
          <Button data-testid="download-prescription">
            <Download className="w-4 h-4 mr-2" /> Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
