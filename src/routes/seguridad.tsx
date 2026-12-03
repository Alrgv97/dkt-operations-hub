import { createFileRoute } from "@tanstack/react-router";
import { Glass, Kpi, PageHeader, Pill } from "@/components/app/ui";
import { incidents } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/seguridad")({
  head: () => seo("Seguridad", "Incidentes, reportes, observaciones, auditorías y cumplimiento."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader title="Seguridad y cumplimiento" subtitle="Incidentes, reportes, observaciones y auditorías." actions={<button className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">Reportar incidente</button>} />
      <div className="mb-4 grid gap-4 sm:grid-cols-4">
        <Kpi label="Cumplimiento" value="96%" status="ok" />
        <Kpi label="Incidentes abiertos" value="1" status="crit" i={1} />
        <Kpi label="Observaciones" value="1" status="warn" i={2} />
        <Kpi label="Días sin accidentes" value="34" status="info" i={3} />
      </div>
      <Glass title="Registros de seguridad" defaultOpen>
        <div className="space-y-2">{incidents.map((i) => <div key={i.id} className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 p-3 text-sm"><div><span className="mr-2 font-semibold">{i.id}</span>{i.text}<div className="text-xs text-muted-foreground">{i.type} · {i.date}</div></div><Pill status={i.status}>{i.type}</Pill></div>)}</div>
      </Glass>
    </>
  );
}
