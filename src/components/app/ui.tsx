import { motion } from "framer-motion";
import type { ReactNode } from "react";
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

export function Glass({ className, children, delay = 0 }: { className?: string; children: ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay }} className={cn("glass min-w-0 p-5", className)}>
      {children}
    </motion.div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle: string; actions?: ReactNode }) {
  return (
    <div className="hero-band mb-6 flex flex-wrap items-end justify-between gap-4 rounded-2xl p-6">
      <div className="min-w-0 max-w-full">
        <h1 className="break-words font-display text-2xl font-semibold sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {actions}
    </div>
  );
}

export function Kpi({ label, value, hint, status = "info", i = 0 }: { label: string; value: string; hint?: string; status?: Status; i?: number }) {
  return (
    <motion.div whileHover={{ y: -3 }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: i * 0.05 }} className="glass kpi-card overflow-hidden p-5">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}<span className={cn("size-2 rounded-full shadow-[0_0_10px_currentColor]", dot[status])} /></div>
      <div className="kpi-value mt-3 font-display text-4xl font-bold tabular-nums">{value}</div>
      <div className="kpi-bar mt-3 h-1 rounded-full bg-muted"><div className={cn("h-full w-2/3 rounded-full", dot[status])} /></div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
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
