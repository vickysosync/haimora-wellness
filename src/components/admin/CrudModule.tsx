import { useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2, Inbox } from "lucide-react";
import { Modal, ConfirmDialog } from "@/components/site/Modal";
import { SafeImage } from "@/components/site/SafeImage";
import { newId } from "@/lib/store";
import { FormFields, validate, type FieldDef, type Rec } from "./fields";

type Props<T extends { id: string }> = {
  title: string;
  singular: string;
  items: T[];
  fields: FieldDef[];
  titleKey: keyof T & string;
  subtitleKey?: keyof T & string;
  imageKey?: keyof T & string;
  blank: Omit<T, "id">;
  onSave: (item: T, isNew: boolean) => void;
  onDelete: (item: T) => void;
};

export function CrudModule<T extends { id: string }>({ title, singular, items, fields, titleKey, subtitleKey, imageKey, blank, onSave, onDelete }: Props<T>) {
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<{ value: Rec; isNew: boolean } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [viewing, setViewing] = useState<T | null>(null);
  const [deleting, setDeleting] = useState<T | null>(null);
  const list = items.filter((i) => JSON.stringify(i).toLowerCase().includes(q.toLowerCase()));

  const save = () => {
    if (!editing) return;
    const errs = validate(fields, editing.value);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const v: Rec = { ...editing.value };
    fields.forEach((f) => { if (f.type === "number") v[f.key] = Number(v[f.key] ?? 0); });
    onSave(v as unknown as T, editing.isNew);
    setEditing(null);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="text-3xl text-primary">{title}</h2><p className="text-sm text-muted-foreground">{items.length} total</p></div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative"><span className="sr-only">Search</span><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="w-full rounded-full border border-input bg-card py-2.5 pl-10 pr-4 text-sm outline-hidden focus:border-leaf sm:w-56" /></label>
          <button onClick={() => { setErrors({}); setEditing({ value: { ...blank, id: newId() } as Rec, isNew: true }); }} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:shadow-lift"><Plus className="h-4 w-4" />Add {singular}</button>
        </div>
      </div>
      {list.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-card p-12 text-center shadow-soft"><Inbox className="mx-auto h-10 w-10 text-muted-foreground" /><p className="mt-3 text-primary">Nothing here yet</p><p className="text-sm text-muted-foreground">Add your first {singular.toLowerCase()} to get started.</p></div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((item) => {
            const r = item as unknown as Rec;
            return (
              <div key={item.id} className="flex gap-4 rounded-2xl bg-card p-4 shadow-soft">
                {imageKey && <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">{r[imageKey] ? <SafeImage src={String(r[imageKey])} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center font-display text-xl text-leaf">{String(r[titleKey]).slice(0, 1)}</div>}</div>}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-primary">{String(r[titleKey])}</p>
                  {subtitleKey && <p className="truncate text-xs text-muted-foreground">{String(r[subtitleKey] ?? "")}</p>}
                  {"featured" in r && r["featured"] ? <span className="mt-1 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent-foreground">Featured</span> : null}
                  <div className="mt-2 flex gap-1">
                    <IconBtn label="View" onClick={() => setViewing(item)}><Eye className="h-4 w-4" /></IconBtn>
                    <IconBtn label="Edit" onClick={() => { setErrors({}); setEditing({ value: { ...r }, isNew: false }); }}><Pencil className="h-4 w-4" /></IconBtn>
                    <IconBtn label="Delete" danger onClick={() => setDeleting(item)}><Trash2 className="h-4 w-4" /></IconBtn>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} wide title={`${editing?.isNew ? "Add" : "Edit"} ${singular}`}>
        {editing && (
          <div className="p-7">
            <h3 className="mb-6 text-2xl text-primary">{editing.isNew ? "Add" : "Edit"} {singular}</h3>
            <FormFields fields={fields} value={editing.value} onChange={(v) => setEditing({ ...editing, value: v })} errors={errors} />
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="rounded-full border border-border px-5 py-2.5 text-sm">Cancel</button>
              <button onClick={save} className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">Save {singular}</button>
            </div>
          </div>
        )}
      </Modal>
      <Modal open={!!viewing} onClose={() => setViewing(null)} wide title={`View ${singular}`}>
        {viewing && (
          <div>
            {imageKey && (viewing as unknown as Rec)[imageKey] ? <SafeImage src={String((viewing as unknown as Rec)[imageKey])} alt="" className="aspect-[21/9] w-full rounded-t-3xl object-cover" /> : null}
            <dl className="space-y-4 p-7">
              {fields.filter((f) => f.type !== "image").map((f) => (
                <div key={f.key}><dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</dt><dd className="mt-0.5 whitespace-pre-line text-foreground">{f.type === "checkbox" ? ((viewing as unknown as Rec)[f.key] ? "Yes" : "No") : String((viewing as unknown as Rec)[f.key] ?? "—")}</dd></div>
              ))}
            </dl>
          </div>
        )}
      </Modal>
      <ConfirmDialog open={!!deleting} message={`This will permanently delete "${deleting ? String((deleting as unknown as Rec)[titleKey]) : ""}".`} onCancel={() => setDeleting(null)} onConfirm={() => { if (deleting) onDelete(deleting); setDeleting(null); }} />
    </div>
  );
}

export function IconBtn({ label, onClick, children, danger = false }: { label: string; onClick: () => void; children: React.ReactNode; danger?: boolean }) {
  return <button aria-label={label} title={label} onClick={onClick} className={`grid h-8 w-8 place-items-center rounded-lg transition ${danger ? "text-destructive hover:bg-destructive/10" : "text-leaf hover:bg-secondary/60"}`}>{children}</button>;
}
