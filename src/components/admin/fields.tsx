import { Upload } from "lucide-react";
import { SafeImage } from "@/components/site/SafeImage";

export type FieldDef = {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "image" | "select" | "checkbox";
  options?: string[];
  required?: boolean;
  help?: string;
  suggestions?: string[];
};
export type Rec = Record<string, unknown>;

export const inputCls = "w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-hidden focus:border-leaf";

function compress(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("decode"));
      img.onload = () => {
        const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function validate(fields: FieldDef[], v: Rec) {
  const errs: Record<string, string> = {};
  for (const f of fields) {
    const val = v[f.key];
    if (f.required && (val === undefined || String(val).trim() === "")) errs[f.key] = `${f.label} is required.`;
    if (f.type === "number" && val !== "" && (Number.isNaN(Number(val)) || Number(val) < 0)) errs[f.key] = "Enter a valid positive number.";
  }
  return errs;
}

export function FormFields({ fields, value, onChange, errors = {} }: { fields: FieldDef[]; value: Rec; onChange: (v: Rec) => void; errors?: Record<string, string> }) {
  const set = (k: string, val: unknown) => onChange({ ...value, [k]: val });
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const val = value[f.key];
        const full = f.type === "textarea" || f.type === "image";
        return (
          <div key={f.key} className={full ? "sm:col-span-2" : ""}>
            {f.type === "checkbox" ? (
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-input bg-background px-4 py-3 text-sm">
                <input type="checkbox" checked={Boolean(val)} onChange={(e) => set(f.key, e.target.checked)} className="h-4 w-4 accent-[var(--primary)]" />
                {f.label}
              </label>
            ) : (
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}{f.required && " *"}</span>
                {f.type === "textarea" ? (
                  <textarea rows={4} value={String(val ?? "")} onChange={(e) => set(f.key, e.target.value)} className={inputCls} />
                ) : f.type === "select" ? (
                  <select value={String(val ?? "")} onChange={(e) => set(f.key, e.target.value)} className={inputCls}>
                    <option value="">Select…</option>
                    {(f.options ?? []).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === "image" ? (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40">
                      {val ? <SafeImage src={String(val)} alt="Preview" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-xs text-muted-foreground">No image</div>}
                    </div>
                    <div className="flex-1 space-y-2">
                      <input placeholder="Paste image URL…" value={String(val ?? "").startsWith("data:") ? "(uploaded image)" : String(val ?? "")} onChange={(e) => set(f.key, e.target.value)} className={inputCls} />
                      <span className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground hover:opacity-90">
                        <Upload className="h-3.5 w-3.5" />Upload image
                        <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try { set(f.key, await compress(file)); } catch { alert("That image could not be read. Try another file."); }
                        }} />
                      </span>
                      {val ? <button type="button" onClick={() => set(f.key, "")} className="ml-2 text-xs text-destructive hover:underline">Remove</button> : null}
                    </div>
                  </div>
                ) : (
                  <>
                    <input type={f.type === "number" ? "number" : "text"} list={f.suggestions ? `dl-${f.key}` : undefined} value={String(val ?? "")} onChange={(e) => set(f.key, e.target.value)} className={inputCls} />
                    {f.suggestions && <datalist id={`dl-${f.key}`}>{f.suggestions.map((s) => <option key={s} value={s} />)}</datalist>}
                  </>
                )}
                {f.help && <span className="mt-1 block text-xs text-muted-foreground">{f.help}</span>}
              </label>
            )}
            {errors[f.key] && <span className="mt-1 block text-xs text-destructive">{errors[f.key]}</span>}
          </div>
        );
      })}
    </div>
  );
}
