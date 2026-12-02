import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { FormFields, validate, type FieldDef, type Rec } from "./fields";

export function ContentForm({ title, description, fields, value, onSave }: { title: string; description: string; fields: FieldDef[]; value: Rec; onSave: (v: Rec) => void }) {
  const [draft, setDraft] = useState<Rec>(value);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  useEffect(() => setDraft(value), [value]);
  return (
    <div>
      <h2 className="text-3xl text-primary">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className="mt-8 rounded-3xl bg-card p-6 shadow-soft md:p-8">
        <FormFields fields={fields} value={draft} onChange={(v) => { setDraft(v); setSaved(false); }} errors={errors} />
        <div className="mt-6 flex items-center justify-end gap-4">
          {saved && <span className="flex items-center gap-1.5 text-sm text-leaf"><CheckCircle2 className="h-4 w-4" />Saved — live on the website</span>}
          <button onClick={() => {
            const errs = validate(fields, draft); setErrors(errs);
            if (Object.keys(errs).length) return;
            onSave(draft); setSaved(true);
          }} className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground hover:shadow-lift">Save changes</button>
        </div>
      </div>
    </div>
  );
}
