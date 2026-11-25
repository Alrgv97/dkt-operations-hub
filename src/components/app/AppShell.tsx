import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { LayoutDashboard, FileText, Package, Truck, UserPlus, ShieldCheck, CalendarDays, ListChecks, TrendingUp, Clock, ShoppingCart, Workflow, Sparkles, X, Send, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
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
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex min-h-screen gap-4 p-4">
      <aside className="sticky top-4 flex h-[calc(100vh-2rem)] w-16 shrink-0 flex-col items-center gap-1 rounded-3xl bg-sidebar py-4 text-sidebar-foreground shadow-xl lg:w-60 lg:items-stretch lg:px-3">
        <div className="mb-4 flex items-center gap-2 px-2">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground">DKT</div>
          <div className="hidden leading-tight lg:block"><div className="font-display text-sm font-semibold">Logistics</div><div className="text-[11px] opacity-60">Operations Hub</div></div>
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
          {nav.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? path === "/" : path.startsWith(to);
            return (
              <Link key={to} to={to} title={label} className={cn("relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-sidebar-accent", active && "text-sidebar-primary-foreground")}>
                {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-sidebar-primary" transition={{ type: "spring", duration: 0.35 }} />}
                <Icon className="relative size-[18px] shrink-0" />
                <span className="relative hidden lg:inline">{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-2 hidden items-center gap-2 rounded-xl bg-sidebar-accent p-2 lg:flex">
          <div className="grid size-8 place-items-center rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">AR</div>
          <div className="text-xs leading-tight"><div className="font-medium">Ana Ruiz</div><div className="opacity-60">Administrador Acogida</div></div>
        </div>
      </aside>
      <main className="min-w-0 flex-1 pb-24">
        <div className="mb-6 flex items-center justify-end">
          <label className="glass flex w-full max-w-sm items-center gap-2 px-3 py-2 text-sm"><Search className="size-4 text-muted-foreground" /><input placeholder="Buscar documentos, tareas, personas…" className="w-full bg-transparent outline-none placeholder:text-muted-foreground" /></label>
        </div>
        {children}
      </main>
      <Copilot />
    </div>
  );
}

function Copilot() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} transition={{ duration: 0.18 }} className="glass fixed bottom-24 right-6 z-50 flex h-[480px] w-[360px] flex-col overflow-hidden p-0">
            <div className="flex items-center justify-between bg-gradient-primary px-4 py-3 text-primary-foreground">
              <div className="flex items-center gap-2 font-display font-semibold"><Sparkles className="size-4" />Agente DKT Operations</div>
              <button onClick={() => setOpen(false)} aria-label="Cerrar"><X className="size-4" /></button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              <div className="rounded-2xl rounded-tl-sm bg-muted p-3">Hola Ana. Puedo responder dudas sobre reglamentos y procedimientos usando solo los documentos cargados.</div>
              <div className="flex flex-wrap gap-2">
                {["¿Qué EPP exige el reglamento?", "Pasos del procedimiento de acogida", "Insumos bajo stock"].map((q) => <span key={q} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{q}</span>)}
              </div>
              <p className="text-xs text-muted-foreground">La búsqueda en documentos se activará al conectar el backend.</p>
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <input placeholder="Pregunta sobre un documento…" className="flex-1 bg-transparent text-sm outline-none" />
              <button className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground" aria-label="Enviar"><Send className="size-4" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} onClick={() => setOpen((o) => !o)} className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-3 font-medium text-primary-foreground shadow-xl" aria-label="Abrir agente IA">
        <Sparkles className="size-4" />Copilot
      </motion.button>
    </>
  );
}
