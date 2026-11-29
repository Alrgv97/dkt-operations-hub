import { useState, type ReactNode } from "react";
import { CheckCircle2, ExternalLink, FileSpreadsheet, Loader2, ShieldCheck, XCircle, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useOperations } from "./OperationsContext";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="flex min-w-0 flex-col gap-1.5 text-xs font-medium text-muted-foreground">{label}{children}</label>;
}
export function SourceButton({ document }: { document: string }) {
  const [open, setOpen] = useState(false);
  return <><Button variant="outline" onClick={() => setOpen(true)}><ExternalLink />Ver Archivo Fuente</Button><Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogTitle>{document}</DialogTitle><DialogDescription>Documento oficial · Google Workspace</DialogDescription><div className="flex items-center gap-3 border-y border-border py-5"><FileSpreadsheet className="size-9 text-primary" /><div><b>Archivo fuente sin conectar</b><p className="mt-1 text-sm text-muted-foreground">La maqueta no abre ni modifica documentos oficiales. El enlace y sus permisos se configurarán al conectar Google Workspace.</p></div></div><Button onClick={() => setOpen(false)}>Entendido</Button></DialogContent></Dialog></>;
}
export function SyncStrip({ document }: { document: string }) {
  const { entries } = useOperations();
  const row = entries.find((entry) => entry.document === document);
  const state = row?.state;
  return <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-y border-border bg-card/50 px-3 py-2.5 text-xs" aria-live="polite"><span className="flex min-w-0 flex-wrap items-center gap-2">{!row ? <Unplug className="size-4 shrink-0 text-muted-foreground" /> : state === "pending" ? <Loader2 className="size-4 shrink-0 animate-spin text-warning" /> : state === "error" ? <XCircle className="size-4 shrink-0 text-destructive" /> : <CheckCircle2 className="size-4 shrink-0 text-success" />}<b>{!row ? "Fuente desconectada" : state === "pending" ? row.stage : state === "error" ? "Error de sincronización" : "Sincronizado"}</b><span className="text-muted-foreground">· Simulación</span></span><span className="break-words text-muted-foreground">{row ? `${row.user} · ${row.date} · ${document}` : document}</span></div>;
}
export function ProtectedNotice() {
  return <div className="mb-5 flex gap-3 border-l-4 border-primary bg-accent/50 p-3 text-sm"><ShieldCheck className="size-5 shrink-0 text-primary" /><div><b>Estructura anual protegida · V2.1</b><p className="mt-1 text-xs text-muted-foreground">Altas, bajas y cambios de orden requieren una migración controlada.</p></div></div>;
}
