import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { Search, Plus, Monitor, RefreshCw, LayoutDashboard, FileText, Package, Truck, UserPlus, ShieldCheck, CalendarDays, ListChecks, TrendingUp, Clock, ShoppingCart, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { Access } from "./Access";
import { useOperations } from "./OperationsContext";
import { Copilot } from "./Copilot";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Status = "ready" | "wip";
const statusInfo = { ready: { label: "Maqueta desarrollada", dot: "bg-success", text: "text-success" }, wip: { label: "En proceso de desarrollo", dot: "bg-warning", text: "text-warning" } } as const;

const nav = [
  { to: "/", group: "Operación", status: "ready" as Status, label: "Dashboard", icon: LayoutDashboard },
  { to: "/planning", group: "Operación", status: "ready" as Status, label: "Planning Permanencias", icon: CalendarDays },
  { to: "/pantallas", group: "Operación", status: "ready" as Status, label: "Pantallas operacionales", icon: Monitor },
  { to: "/sincronizacion", group: "Operación", status: "ready" as Status, label: "Sincronización", icon: RefreshCw },
  { to: "/documentos", group: "Gestión", status: "wip" as Status, label: "Documentos", icon: FileText },
  { to: "/insumos", group: "Gestión", status: "ready" as Status, label: "Insumos", icon: Package },
  { to: "/transporte", group: "Gestión", status: "wip" as Status, label: "Transporte", icon: Truck },
  { to: "/enrolamientos", group: "Gestión", status: "ready" as Status, label: "Enrolamientos", icon: UserPlus },
  { to: "/seguridad", group: "Gestión", status: "wip" as Status, label: "Seguridad", icon: ShieldCheck },
  { to: "/ordenes", group: "Gestión", status: "wip" as Status, label: "Órdenes de compra", icon: ShoppingCart },
  { to: "/calendario", group: "Equipo", status: "wip" as Status, label: "Calendario", icon: CalendarDays },
  { to: "/tareas", group: "Equipo", status: "wip" as Status, label: "Tareas", icon: ListChecks },
  { to: "/progreso", group: "Equipo", status: "wip" as Status, label: "Mi progreso", icon: TrendingUp },
  { to: "/horarios", group: "Equipo", status: "wip" as Status, label: "Horarios", icon: Clock },
  { to: "/automatizacion", group: "Sistema", status: "ready" as Status, label: "Automatización", icon: Workflow },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { profile, sectionStatuses, setSectionStatus } = useOperations();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current = nav.find((item) => item.to === "/" ? path === "/" : path.startsWith(item.to));
  const currentStatus = current ? sectionStatuses[current.to] ?? current.status : null;
  return (
    <div className="min-h-screen p-2 sm:p-4">
      <div className="app-frame flex min-h-[calc(100vh-2rem)] gap-3 rounded-3xl p-2 sm:gap-5 sm:p-3">
      <aside className="sticky top-4 flex h-[calc(100vh-3.5rem)] w-16 shrink-0 flex-col items-center gap-1 rounded-2xl border border-sidebar-border sidebar-hud py-4 text-sidebar-foreground lg:w-60 lg:items-stretch lg:px-3">
        <div className="mb-4 flex items-center gap-2 px-2">
          <div className="grid size-9 place-items-center rounded-lg bg-gradient-primary glow font-display text-sm font-bold text-primary-foreground">DKT</div>
          <div className="hidden leading-tight lg:block"><div className="font-display text-sm font-semibold">Logistics</div><div className="text-[10px] uppercase opacity-60">Ready to play</div></div>
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
          {nav.map(({ to, group, label, status: initialStatus, icon: Icon }, index) => {
            const status = sectionStatuses[to] ?? initialStatus;
            const active = to === "/" ? path === "/" : path.startsWith(to);
            const showGroup = index === 0 || nav[index - 1]?.group !== group;
            return (
              <div key={to}>
              {showGroup && <div className="mb-1 mt-3 hidden px-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground lg:block">{group}</div>}
              <Link to={to} title={`${label} · ${statusInfo[status].label}`} className={cn("relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-sidebar-accent", active && "text-sidebar-primary-foreground")}>
                {active && <motion.span layoutId="nav-active" className="nav-active absolute inset-0 rounded-xl" transition={{ type: "spring", duration: 0.35 }} />}
                <Icon className="relative size-[18px] shrink-0" />
                <span className="relative hidden min-w-0 flex-1 truncate text-[12px] lg:inline">{label}</span>
                {status === "wip" && <span aria-label={statusInfo[status].label} className={cn("absolute right-1 top-1 size-2 rounded-full animate-pulse lg:static lg:size-2 lg:shrink-0", statusInfo[status].dot)} />}
              </Link>
              </div>
            );
          })}
        </nav>
        <div className="mt-2 border-t border-sidebar-border pt-3 lg:block"><Access /><div className="hidden px-2 text-[10px] opacity-60 lg:block">{profile?.role ?? "Visita de demostración"}</div></div>
      </aside>
      <main className="min-w-0 flex-1 pb-24">
        <div className="topbar sticky top-2 z-20 mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3 py-2 text-xs text-muted-foreground backdrop-blur-xl">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span>Acogida <span className="opacity-50">›</span> <b className="text-foreground">{current?.label ?? "Inicio"}</b></span>
            <span className="hidden items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-1.5 md:flex"><Search className="size-3.5" />Buscar módulos, personas, documentos…</span>
            {current && currentStatus && <Select value={currentStatus} onValueChange={(value) => { if (value === "ready" || value === "wip") setSectionStatus(current.to, value); }}>
              <SelectTrigger aria-label={`Estado de desarrollo de ${current.label}`} data-testid="section-status" className={cn("h-8 w-auto max-w-full gap-2 text-xs normal-case", statusInfo[currentStatus].text)}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(["ready", "wip"] as const).map((status) => <SelectItem key={status} value={status}><span className="inline-flex items-center gap-2"><span className={cn("size-2 shrink-0 rounded-full", statusInfo[status].dot)} />{statusInfo[status].label}</span></SelectItem>)}
              </SelectContent>
            </Select>}
                      </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-1 text-warning"><span className="size-1.5 rounded-full bg-warning" />Demo · datos simulados</span>
            <Link to="/tareas" className="nav-active hidden items-center gap-1 rounded-lg px-3 py-1.5 font-semibold text-primary-foreground sm:flex"><Plus className="size-3.5" />Nuevo</Link>
          </div>
        </div>
        {children}
      </main>
      </div>
      <Copilot />
    </div>
  );
}
