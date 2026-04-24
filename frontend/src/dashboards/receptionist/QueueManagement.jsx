import { useEffect, useState } from "react";
import { api } from "../../services/mockData";
import { QueueToken } from "../../components/QueueToken";
import { Button } from "../../components/ui/button";
import { ArrowRight, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export default function QueueManagement() {
  const [queue, setQueue] = useState([]);

  const load = () => api.getQueue().then(setQueue);
  useEffect(() => { load(); }, []);

  const advance = async () => {
    await api.advanceQueue();
    toast.success("Advanced to next token");
    load();
  };

  return (
    <div className="space-y-6 max-w-4xl" data-testid="queue-mgmt">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <span className="label-eyebrow">Live</span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">Queue management</h2>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={load} data-testid="refresh-q"><RotateCcw className="w-4 h-4 mr-2" /> Refresh</Button>
          <Button onClick={advance} data-testid="advance-q"><ArrowRight className="w-4 h-4 mr-2" /> Advance queue</Button>
        </div>
      </div>

      <QueueToken queue={queue} />
    </div>
  );
}
