import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Activity, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Status } from "@/lib/data";

const tone: Record<Status, string> = {
  ok: "bg-success/15 text-success",
  warn: "bg-warning/20 text-foreground",
  crit: "bg-destructive/15 text-destructive",
  info: "bg-info/20 text-accent-foreground",
};
export const dot: Record<Status, string> = { ok: "bg-success", warn: "bg-warning", crit: "bg-destructive", info: "bg-info" };

export function Pill({ status, children }: { status: Status; children: ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold", tone[status])}><span className={cn("size-1.5 rounded-full", dot[status])} />{children}</span>;
}

export function textStatus(s: string): Status {
  if (/realizad|aprobad|complet|activo/i.test(s)) return "ok";
  if (/pendient|revisi/i.test(s)) return "warn";
  if (/alerta|rechaz|bloque/i.test(s)) return "crit";
  return "info";
}

export function Glass({ className, children, delay = 0, title, extra, defaultOpen = false }: { className?: string; children: ReactNode; delay?: number; title?: string; extra?: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay }} className={cn("glass min-w-0 p-5", className)}>
      {title ? <>
        <div className="flex items-center justify-between gap-2">
          <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
            <ChevronDown className={cn("size-4 shrink-0 text-primary transition-transform", !open && "-rotate-90")} />
            <h2 className="truncate font-display font-semibold">{title}</h2>
          </button>
          {extra}
          <button type="button" onClick={() => setOpen((v) => !v)} className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground">{open ? "Ocultar" : "Mostrar"}</button>
        </div>
        <AnimatePresence initial={false}>{open && <motion.div key="c" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="pt-3">{children}</div></motion.div>}</AnimatePresence>
      </> : children}
    </motion.div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0 max-w-full">
        <h1 className="break-words text-2xl font-semibold tracking-tight sm:text-[32px]">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {actions}
    </div>
  );
}

export function Kpi({ label, value, hint, status = "info", i = 0 }: { label: string; value: string; hint?: string; status?: Status; i?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: i * 0.05 }} className="glass overflow-hidden p-5">
      <div className="flex items-center justify-between"><span className="icon-chip"><Activity className="size-4" /></span><span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold", tone[status])}><span className={cn("size-1.5 rounded-full", dot[status])} />{status === "ok" ? "OK" : status === "warn" ? "Atención" : status === "crit" ? "Crítico" : "Info"}</span></div>
      <div className="kpi-value mt-4 text-3xl font-bold tabular-nums">{value}</div>
      <div className="mt-1 text-sm font-semibold">{label}</div>
      {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
    </motion.div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">{head.map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-border transition-colors hover:bg-accent/40">{r.map((c, j) => <td key={j} className="px-3 py-3">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
