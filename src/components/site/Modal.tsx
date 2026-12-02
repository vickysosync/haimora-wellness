import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({ open, onClose, children, wide = false, title }: { open: boolean; onClose: () => void; children: ReactNode; wide?: boolean; title?: string }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="page-enter absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`page-enter relative max-h-[92vh] w-full overflow-y-auto rounded-3xl bg-card shadow-lift ${wide ? "max-w-4xl" : "max-w-xl"}`}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-background/90 text-foreground transition hover:rotate-90 hover:bg-background">
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, message, onConfirm, onCancel }: { open: boolean; message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <Modal open={open} onClose={onCancel} title="Confirm">
      <div className="p-8">
        <h3 className="text-2xl text-primary">Are you sure?</h3>
        <p className="mt-2 text-muted-foreground">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted">Cancel</button>
          <button onClick={onConfirm} className="rounded-full bg-destructive px-5 py-2.5 text-sm font-medium text-destructive-foreground hover:opacity-90">Delete</button>
        </div>
      </div>
    </Modal>
  );
}
