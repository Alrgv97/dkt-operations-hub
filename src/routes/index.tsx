import { createFileRoute, Link } from "@tanstack/react-router";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { Glass, Kpi, PageHeader, Pill, textStatus } from "@/components/app/ui";
import { activity, alerts, events, kpis, tasks, trips, weekly } from "@/lib/data";
import { seo } from "@/lib/seo";
import { useOperations } from "@/components/app/OperationsContext";

export const Route = createFileRoute("/")({
  head: () => seo("Dashboard", "KPIs, actividad, alertas y tareas del equipo de Acogida."),
  component: Index,
});

function Index() {
  const { profile, inventory, entries, visitors } = useOperations();
  const low = inventory.filter((item) => item.stock < item.min).length;
  const summaryKpis = kpis.map((item) => item.label === "Insumos bajo stock" ? { ...item, value: String(low) } : item.label === "Enrolamientos activos" ? { ...item, value: String(visitors.filter((visitor) => visitor.col === "Activo").length), delta: `${visitors.length} registros demo` } : item);
  return (
    <>
      <PageHeader title={profile ? `Hola, ${profile.name.split(" ")[0] ?? profile.name}` : "DKT Logistics Operations Hub"} subtitle="Ready to play · Resumen operativo de Acogida · Demostración" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryKpis.map((k, i) => <Kpi key={k.label} label={k.label} value={k.value} hint={k.delta} status={k.status} i={i} />)}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Glass className="xl:col-span-2" delay={0.1}>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display font-semibold">Indicadores logísticos</h2><span className="text-xs text-muted-foreground">Viajes por día · semana de ejemplo</span></div>
          <div className="h-60">
            <ResponsiveContainer>
              <AreaChart data={weekly}>
                <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4} /><stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} /></linearGradient></defs>
                <XAxis dataKey="d" axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Area type="monotone" dataKey="viajes" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Glass>
        <Glass delay={0.15}>
          <h2 className="mb-3 font-display font-semibold">Alertas importantes</h2>
          <div className="space-y-2">{alerts.map((a) => <div key={a.text} className="rounded-xl bg-muted/60 p-3 text-sm"><Pill status={a.status}>{a.status === "crit" ? "Crítico" : a.status === "warn" ? "Advertencia" : "Info"}</Pill><p className="mt-1.5">{a.text}</p></div>)}</div>
        </Glass>
        <Glass delay={0.2}>
          <h2 className="mb-3 font-display font-semibold">Actividad reciente</h2>
          <ol className="relative space-y-4 border-l border-border pl-4">{entries.slice(0, 3).map((entry) => <li key={entry.id} className="text-sm"><b>{entry.user}</b> · {entry.action}<div className="mt-1 text-xs text-muted-foreground">{entry.date} · {entry.state === "pending" ? "Pendiente" : entry.state === "error" ? "Error · demo" : "Sincronizado · demo"}</div></li>)}{activity.slice(0, entries.length ? 1 : 4).map((a) => <li key={a.what} className="text-sm"><span className="absolute -left-1 mt-1.5 size-2 rounded-full bg-primary" /><b>{a.who}</b> {a.what}<div className="text-xs text-muted-foreground">{a.when} · Ejemplo</div></li>)}</ol>
        </Glass>
        <Glass delay={0.25}>
          <div className="mb-3 flex justify-between"><h2 className="font-display font-semibold">Tareas pendientes</h2><Link to="/tareas" className="text-xs text-primary">Ver todas</Link></div>
          <div className="space-y-2">{tasks.filter((t) => t.status !== "Completada").map((t) => <div key={t.title} className="flex items-center justify-between gap-2 text-sm"><span className="truncate">{t.title}</span><Pill status={textStatus(t.status)}>{t.status}</Pill></div>)}</div>
        </Glass>
        <Glass delay={0.3}>
          <h2 className="mb-3 font-display font-semibold">Estado de operaciones y próximos eventos</h2>
          <div className="space-y-2 text-sm">
            {trips.slice(1, 3).map((t) => <div key={t.id} className="flex flex-wrap justify-between gap-2"><span>{t.id} · {t.route}</span><Pill status={textStatus(t.status)}>{t.status}</Pill></div>)}
            <div className="my-2 border-t border-border" />
            {events.slice(0, 3).map((e) => <div key={e.title} className="flex flex-wrap justify-between gap-2"><span>{e.title}</span><span className="text-muted-foreground">{e.day}/11 · {e.time}</span></div>)}
          </div>
        </Glass>
      </div>
    </>
  );
}
