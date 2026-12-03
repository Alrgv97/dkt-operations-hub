import { createFileRoute } from "@tanstack/react-router";
import { Glass, PageHeader, Pill, Table, textStatus } from "@/components/app/ui";
import { orders } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/ordenes")({
  head: () => seo("Órdenes de compra", "Solicitudes, aprobaciones, estado e historial."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader title="Órdenes de compra" subtitle="Solicitudes, aprobaciones e historial." actions={<button className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">Nueva solicitud</button>} />
      <Glass title="Listado de órdenes" defaultOpen>
        <Table head={["Orden", "Detalle", "Monto", "Solicitante", "Estado"]} rows={orders.map((o) => [<b key="i">{o.id}</b>, o.item, o.amount, o.requester, <Pill key="s" status={textStatus(o.status)}>{o.status}</Pill>])} />
      </Glass>
    </>
  );
}
