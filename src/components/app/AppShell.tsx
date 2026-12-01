import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { Monitor, RefreshCw, LayoutDashboard, FileText, Package, Truck, UserPlus, ShieldCheck, CalendarDays, ListChecks, TrendingUp, Clock, ShoppingCart, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { Access } from "./Access";
import { useOperations } from "./OperationsContext";
import { Copilot } from "./Copilot";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Status = "ready" | "wip";
const statusInfo = { ready: { label: "Maqueta desarrollada", dot: "bg-success", text: "text-success" }, wip: { label: "En proceso de desarrollo", dot: "bg-warning", text: "text-warning" } } as const;

const nav = [
  { to: "/", status: "ready" as Status, label: "Dashboard", icon: LayoutDashboard },
  { to: "/planning", status: "ready" as Status, label: "Planning Permanencias", icon: CalendarDays },
  { to: "/pantallas", status: "ready" as Status, label: "Pantallas operacionales", icon: Monitor },
  { to: "/sincronizacion", status: "ready" as Status, label: "Sincronización", icon: RefreshCw },
  { to: "/documentos", status: "wip" as Status, label: "Documentos", icon: FileText },
  { to: "/insumos", status: "ready" as Status, label: "Insumos", icon: Package },
  { to: "/transporte", status: "wip" as Status, label: "Transporte", icon: Truck },
  { to: "/enrolamientos", status: "ready" as Status, label: "Enrolamientos", icon: UserPlus },
  { to: "/seguridad", status: "wip" as Status, label: "Seguridad", icon: ShieldCheck },
  { to: "/calendario", status: "wip" as Status, label: "Calendario", icon: CalendarDays },
  { to: "/tareas", status: "wip" as Status, label: "Tareas", icon: ListChecks },
  { to: "/progreso", status: "wip" as Status, label: "Mi progreso", icon: TrendingUp },
  { to: "/horarios", status: "wip" as Status, label: "Horarios", icon: Clock },
  { to: "/ordenes", status: "wip" as Status, label: "Órdenes de compra", icon: ShoppingCart },
  { to: "/automatizacion", status: "ready" as Status, label: "Automatización", icon: Workflow },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { profile, sectionStatuses, setSectionStatus } = useOperations();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current = nav.find((item) => item.to === "/" ? path === "/" : path.startsWith(item.to));
  const currentStatus = current ? sectionStatuses[current.to] ?? current.status : null;
  return (
    <div className="flex min-h-screen gap-3 p-2 sm:gap-5 sm:p-4">
      <div className="grid-backdrop" aria-hidden />
      <aside className="sticky top-4 flex h-[calc(100vh-2rem)] w-16 shrink-0 flex-col items-center gap-1 rounded-2xl border border-sidebar-border bg-sidebar py-4 text-sidebar-foreground shadow-xl backdrop-blur-xl lg:w-64 lg:items-stretch lg:px-3">
        <div className="mb-4 flex items-center gap-2 px-2">
          <div className="grid size-9 place-items-center rounded-lg bg-gradient-primary glow font-display text-sm font-bold text-primary-foreground">DKT</div>
          <div className="hidden leading-tight lg:block"><div className="font-display text-sm font-semibold">Logistics</div><div className="text-[10px] uppercase opacity-60">Ready to play</div></div>
        </div>
        <div className="mb-2 hidden gap-3 px-2 text-[10px] opacity-70 lg:flex"><span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-success" />Desarrollada</span><span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-warning" />En proceso</span></div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
          {nav.map(({ to, label, status: initialStatus, icon: Icon }) => {
            const status = sectionStatuses[to] ?? initialStatus;
            const active = to === "/" ? path === "/" : path.startsWith(to);
            return (
              <Link key={to} to={to} title={`${label} · ${statusInfo[status].label}`} className={cn("relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-sidebar-accent", active && "text-sidebar-primary-foreground")}>
                {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-gradient-primary glow" transition={{ type: "spring", duration: 0.35 }} />}
                <Icon className="relative size-[18px] shrink-0" />
                <span className="relative hidden min-w-0 flex-1 truncate text-[12px] lg:inline">{label}</span>
                <span aria-label={statusInfo[status].label} className={cn("absolute right-1 top-1 size-2 rounded-full lg:static lg:size-2 lg:shrink-0", statusInfo[status].dot)} />
              </Link>
            );
          })}
        </nav>
        <div className="mt-2 border-t border-sidebar-border pt-3 lg:block"><Access /><div className="hidden px-2 text-[10px] opacity-60 lg:block">{profile?.role ?? "Visita de demostración"}</div></div>
      </aside>
      <main className="min-w-0 flex-1 pb-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-[10px] font-semibold uppercase text-muted-foreground">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span>Operations hub / Acogida</span>
            {current && currentStatus && <Select value={currentStatus} onValueChange={(value) => { if (value === "ready" || value === "wip") setSectionStatus(current.to, value); }}>
              <SelectTrigger aria-label={`Estado de desarrollo de ${current.label}`} data-testid="section-status" className={cn("h-8 w-auto max-w-full gap-2 text-xs normal-case", statusInfo[currentStatus].text)}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(["ready", "wip"] as const).map((status) => <SelectItem key={status} value={status}><span className="inline-flex items-center gap-2"><span className={cn("size-2 shrink-0 rounded-full", statusInfo[status].dot)} />{statusInfo[status].label}</span></SelectItem>)}
              </SelectContent>
            </Select>}
            <span className="normal-case">Backend pendiente</span>
          </div>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-warning animate-pulse" />Maqueta interactiva · Datos simulados</span>
        </div>
        {children}
      </main>
      <Copilot />
    </div>
  );
}
