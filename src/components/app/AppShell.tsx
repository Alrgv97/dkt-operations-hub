import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { Monitor, RefreshCw, LayoutDashboard, FileText, Package, Truck, UserPlus, ShieldCheck, CalendarDays, ListChecks, TrendingUp, Clock, ShoppingCart, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { Access } from "./Access";
import { useOperations } from "./OperationsContext";
import { Copilot } from "./Copilot";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/planning", label: "Planning Permanencias", icon: CalendarDays },
  { to: "/pantallas", label: "Pantallas operacionales", icon: Monitor },
  { to: "/sincronizacion", label: "Sincronización", icon: RefreshCw },
  { to: "/documentos", label: "Documentos", icon: FileText },
  { to: "/insumos", label: "Insumos", icon: Package },
  { to: "/transporte", label: "Transporte", icon: Truck },
  { to: "/enrolamientos", label: "Enrolamientos", icon: UserPlus },
  { to: "/seguridad", label: "Seguridad", icon: ShieldCheck },
  { to: "/calendario", label: "Calendario", icon: CalendarDays },
  { to: "/tareas", label: "Tareas", icon: ListChecks },
  { to: "/progreso", label: "Mi progreso", icon: TrendingUp },
  { to: "/horarios", label: "Horarios", icon: Clock },
  { to: "/ordenes", label: "Órdenes de compra", icon: ShoppingCart },
  { to: "/automatizacion", label: "Automatización", icon: Workflow },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { profile } = useOperations();
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex min-h-screen gap-3 p-2 sm:gap-5 sm:p-4">
      <div className="grid-backdrop" aria-hidden />
      <aside className="sticky top-4 flex h-[calc(100vh-2rem)] w-16 shrink-0 flex-col items-center gap-1 rounded-2xl border border-sidebar-border bg-sidebar py-4 text-sidebar-foreground shadow-xl backdrop-blur-xl lg:w-64 lg:items-stretch lg:px-3">
        <div className="mb-4 flex items-center gap-2 px-2">
          <div className="grid size-9 place-items-center rounded-lg bg-gradient-primary glow font-display text-sm font-bold text-primary-foreground">DKT</div>
          <div className="hidden leading-tight lg:block"><div className="font-display text-sm font-semibold">Logistics</div><div className="text-[10px] uppercase opacity-60">Ready to play</div></div>
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
          {nav.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? path === "/" : path.startsWith(to);
            return (
              <Link key={to} to={to} title={label} className={cn("relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-sidebar-accent", active && "text-sidebar-primary-foreground")}>
                {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-gradient-primary glow" transition={{ type: "spring", duration: 0.35 }} />}
                <Icon className="relative size-[18px] shrink-0" />
                <span className="relative hidden text-[12px] lg:inline">{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-2 border-t border-sidebar-border pt-3 lg:block"><Access /><div className="hidden px-2 text-[10px] opacity-60 lg:block">{profile?.role ?? "Visita de demostración"}</div></div>
      </aside>
      <main className="min-w-0 flex-1 pb-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-[10px] font-semibold uppercase text-muted-foreground"><span>Operations hub / Acogida</span><span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-warning animate-pulse" />Maqueta interactiva · Datos simulados</span></div>
        {children}
      </main>
      <Copilot />
    </div>
  );
}
