import { createFileRoute } from "@tanstack/react-router";
import { Glass, Kpi, PageHeader, Pill, Table } from "@/components/app/ui";
import { supplies } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/insumos")({
  head: () => seo("Insumos", "Inventario, entradas, salidas y alertas de stock."),
  component: Page,
});

function Page() {
  const total = supplies.reduce((a, s) => a + s.stock, 0);
  const low = supplies.filter((s) => s.stock < s.min).length;
  return (
    <>
      <PageHeader title="Gestión de insumos" subtitle="Inventario, entradas, salidas, solicitudes e historial." actions={<div className="flex gap-2"><button className="glass px-4 py-2 text-sm">Registrar salida</button><button className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">Registrar entrada</button></div>} />
      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <Kpi label="Stock actual" value={String(total)} hint="unidades" status="info" />
        <Kpi label="Consumo semanal" value={String(supplies.reduce((a, s) => a + s.week, 0))} hint="unidades" status="ok" i={1} />
        <Kpi label="Consumo mensual" value={String(supplies.reduce((a, s) => a + s.month, 0))} hint={`${low} alertas de stock`} status="warn" i={2} />
      </div>
      <Glass>
        <Table head={["Insumo", "Stock", "Mínimo", "Semana", "Mes", "Estado"]} rows={supplies.map((s) => [
          <b key="i">{s.item}</b>, s.stock, s.min, s.week, s.month,
          s.stock < s.min ? <Pill key="p" status="crit">Bajo stock</Pill> : <Pill key="p" status="ok">Correcto</Pill>,
        ])} />
      </Glass>
    </>
  );
}
