import { useState } from "react";
import { Eye, Trash2, Search, Inbox, Mail, Phone } from "lucide-react";
import { useSiteData, updateData, removeItem } from "@/lib/store";
import { Modal, ConfirmDialog } from "@/components/site/Modal";
import { IconBtn } from "./CrudModule";
import type { Enquiry, EnquiryStatus } from "@/lib/types";

const STATUSES: EnquiryStatus[] = ["New", "In Progress", "Resolved"];
const badge: Record<EnquiryStatus, string> = { New: "bg-accent/25 text-accent-foreground", "In Progress": "bg-secondary text-secondary-foreground", Resolved: "bg-primary/10 text-primary" };
export const StatusBadge = ({ s }: { s: EnquiryStatus }) => <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${badge[s]}`}>{s}</span>;

export function Enquiries() {
  const { enquiries } = useSiteData();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"All" | EnquiryStatus>("All");
  const [view, setView] = useState<Enquiry | null>(null);
  const [del, setDel] = useState<Enquiry | null>(null);
  const list = enquiries.filter((e) => (filter === "All" || e.status === filter) && (e.name + e.email + e.subject + e.message).toLowerCase().includes(q.toLowerCase()));
  const setStatus = (e: Enquiry, status: EnquiryStatus) => {
    updateData((d) => ({ ...d, enquiries: d.enquiries.map((x) => (x.id === e.id ? { ...x, status } : x)) }), `Enquiry from ${e.name} marked ${status}`);
    if (view?.id === e.id) setView({ ...e, status });
  };
  return (
    <div>
      <h2 className="text-3xl text-primary">Enquiries</h2>
      <p className="text-sm text-muted-foreground">Messages submitted through the Contact page (stored in this browser).</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><span className="sr-only">Search enquiries</span><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search enquiries…" className="w-full rounded-full border border-input bg-card py-2.5 pl-10 pr-4 text-sm outline-hidden" /></label>
        <div className="flex flex-wrap gap-2">{(["All", ...STATUSES] as const).map((s) => <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-2 text-sm ${filter === s ? "bg-primary text-primary-foreground" : "bg-card"}`}>{s}</button>)}</div>
      </div>
      {list.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-card p-12 text-center shadow-soft"><Inbox className="mx-auto h-10 w-10 text-muted-foreground" /><p className="mt-3 text-primary">No enquiries found</p><p className="text-sm text-muted-foreground">Submissions from the Contact page will appear here.</p></div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-3xl bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="p-4">Name</th><th className="p-4">Subject</th><th className="p-4">Date</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr></thead>
            <tbody>
              {list.map((e) => (
                <tr key={e.id} className="border-b border-border/60 last:border-0">
                  <td className="p-4"><p className="font-semibold text-primary">{e.name}</p><p className="text-xs text-muted-foreground">{e.email}</p></td>
                  <td className="max-w-[220px] truncate p-4">{e.subject}</td>
                  <td className="whitespace-nowrap p-4 text-muted-foreground">{new Date(e.createdAt).toLocaleDateString()}</td>
                  <td className="p-4"><select aria-label="Status" value={e.status} onChange={(ev) => setStatus(e, ev.target.value as EnquiryStatus)} className="rounded-lg border border-input bg-background px-2 py-1 text-xs">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
                  <td className="p-4"><div className="flex justify-end gap-1"><IconBtn label="View" onClick={() => setView(e)}><Eye className="h-4 w-4" /></IconBtn><IconBtn label="Delete" danger onClick={() => setDel(e)}><Trash2 className="h-4 w-4" /></IconBtn></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal open={!!view} onClose={() => setView(null)} title="Enquiry details">
        {view && (
          <div className="space-y-4 p-8">
            <StatusBadge s={view.status} />
            <h3 className="text-2xl text-primary">{view.subject}</h3>
            <p className="text-sm text-muted-foreground">From <b className="text-foreground">{view.name}</b> · {new Date(view.createdAt).toLocaleString()}</p>
            <div className="flex flex-wrap gap-4 text-sm"><a href={`mailto:${view.email}`} className="flex items-center gap-1.5 text-leaf"><Mail className="h-4 w-4" />{view.email}</a><a href={`tel:${view.phone}`} className="flex items-center gap-1.5 text-leaf"><Phone className="h-4 w-4" />{view.phone}</a></div>
            <p className="whitespace-pre-line rounded-2xl bg-muted p-4">{view.message}</p>
            <div className="flex flex-wrap gap-2">{STATUSES.map((s) => <button key={s} onClick={() => setStatus(view, s)} className={`rounded-full px-4 py-2 text-xs font-semibold ${view.status === s ? "bg-primary text-primary-foreground" : "bg-muted"}`}>Mark {s}</button>)}</div>
          </div>
        )}
      </Modal>
      <ConfirmDialog open={!!del} message={`Delete the enquiry from ${del?.name ?? ""}?`} onCancel={() => setDel(null)} onConfirm={() => { if (del) removeItem("enquiries", del.id, `Deleted enquiry from ${del.name}`); setDel(null); setView(null); }} />
    </div>
  );
}
