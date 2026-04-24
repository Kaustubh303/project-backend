import { useMemo, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { EmptyState } from "./EmptyState";

export const DataTable = ({ columns, rows, searchableKeys = [], pageSize = 8, emptyTitle = "No records", emptyDescription, rowKey = "id", renderActions, testId = "data-table" }) => {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const query = q.toLowerCase();
    return rows.filter((r) =>
      searchableKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(query))
    );
  }, [q, rows, searchableKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="space-y-4" data-testid={testId}>
      {searchableKeys.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
            className="pl-9 h-10"
            data-testid={`${testId}-search`}
          />
        </div>
      )}

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr>
                {columns.map((c) => (
                  <th key={c.key} className="label-eyebrow text-left px-5 py-3.5 font-bold whitespace-nowrap">
                    {c.header}
                  </th>
                ))}
                {renderActions && <th className="label-eyebrow text-right px-5 py-3.5 font-bold">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + (renderActions ? 1 : 0)}>
                    <EmptyState title={emptyTitle} description={emptyDescription} />
                  </td>
                </tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row[rowKey] ?? idx} className="border-t border-border hover:bg-muted/30 transition-colors">
                    {columns.map((c) => (
                      <td key={c.key} className="px-5 py-4 align-middle">
                        {c.render ? c.render(row) : row[c.key]}
                      </td>
                    ))}
                    {renderActions && (
                      <td className="px-5 py-4 text-right">{renderActions(row)}</td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {filtered.length > pageSize && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Page {safePage} of {totalPages} · {filtered.length} records
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1} data-testid={`${testId}-prev`}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} data-testid={`${testId}-next`}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
