import { createFileRoute } from "@tanstack/react-router";
import { Glass, Kpi, PageHeader } from "@/components/app/ui";
import { tasks } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/progreso")({
  head: () => seo("Mi progreso", "Tareas realizadas, pendientes e indicadores personales."),
  component: Page,
});

function Page() {
  const done = tasks.filter((t) => t.status === "Completada").length;
  const pct = Math.round((done / tasks.length) * 100);
  return (
    <>
      <PageHeader title="Mi progreso" subtitle="Indicadores personales de Ana Ruiz" />
      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <Kpi label="Tareas realizadas" value={String(done)} status="ok" />
        <Kpi label="Tareas pendientes" value={String(tasks.length - done)} status="warn" i={1} />
        <Kpi label="Cumplimiento" value={`${pct}%`} status="info" i={2} />
      </div>
      <Glass title="Cumplimiento del mes" defaultOpen>
        <div className="mb-2 text-sm font-medium">Cumplimiento del mes</div>
        <div className="h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-primary" style={{ width: `${pct}%` }} /></div>
      </Glass>
    </>
  );
}
