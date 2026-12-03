import { createFileRoute } from "@tanstack/react-router";
import { Glass, Kpi, PageHeader, Pill, Table, textStatus } from "@/components/app/ui";
import { trips } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/transporte")({
  head: () => seo("Transporte", "Vehículos, conductores, rutas y programación de viajes."),
  component: Page,
});

function Page() {
  const c = (s: string) => String(trips.filter((t) => t.status === s).length);
  return (
    <>
      <PageHeader title="Gestión de transporte" subtitle="Vehículos, conductores, rutas, programación y estado." />
      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <Kpi label="Viajes realizados" value={c("Realizado")} status="ok" />
        <Kpi label="Viajes pendientes" value={String(trips.filter((t) => t.status !== "Realizado").length)} status="warn" i={1} />
        <Kpi label="Alertas" value={c("Alerta")} status="crit" i={2} />
      </div>
      <Glass title="Detalle de transporte" defaultOpen>
        <Table head={["Viaje", "Vehículo", "Conductor", "Ruta", "Hora", "Estado"]} rows={trips.map((t) => [<b key="i">{t.id}</b>, t.vehicle, t.driver, t.route, t.time, <Pill key="s" status={textStatus(t.status)}>{t.status}</Pill>])} />
      </Glass>
    </>
  );
}
