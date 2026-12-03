import { createFileRoute } from "@tanstack/react-router";
import { Glass, PageHeader, Table } from "@/components/app/ui";
import { shifts } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/horarios")({
  head: () => seo("Horarios", "Turnos, horarios, asistencia y programación semanal."),
  component: Page,
});

const label: Record<string, string> = { M: "bg-info/25", T: "bg-warning/30", N: "bg-graphite text-graphite-foreground", "—": "text-muted-foreground" };
function Page() {
  return (
    <>
      <PageHeader title="Horarios y programación" subtitle="Semana 23–29 nov · M: Mañana 06–14 · T: Tarde 14–22 · N: Noche 22–06" />
      <Glass title="Programación semanal" defaultOpen>
        <Table head={["Colaborador", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom", "Asistencia"]} rows={shifts.map((s) => [
          <b key="n">{s.name}</b>, ...s.days.map((d, i) => <span key={i} className={`inline-grid size-7 place-items-center rounded-lg text-xs font-semibold ${label[d]}`}>{d}</span>), s.attendance,
        ])} />
      </Glass>
    </>
  );
}
