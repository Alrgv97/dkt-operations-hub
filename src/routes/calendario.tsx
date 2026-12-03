import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Glass, PageHeader } from "@/components/app/ui";
import { events } from "@/lib/data";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendario")({
  head: () => seo("Calendario", "Actividades, capacitaciones y reuniones del equipo."),
  component: Page,
});

type View = "Día" | "Semana" | "Mes";
function Page() {
  const [view, setView] = useState<View>("Mes");
  const days = view === "Día" ? [25] : view === "Semana" ? [23, 24, 25, 26, 27, 28, 29] : Array.from({ length: 30 }, (_, i) => i + 1);
  return (
    <>
      <PageHeader title="Calendario centralizado" subtitle="Noviembre 2026 · individual y por equipo" actions={
        <div className="glass flex p-1">{(["Día", "Semana", "Mes"] as View[]).map((v) => <button key={v} onClick={() => setView(v)} className={cn("rounded-xl px-3 py-1 text-sm", view === v && "bg-primary text-primary-foreground")}>{v}</button>)}</div>} />
      <Glass title="Calendario" defaultOpen>
        <div className={cn("grid gap-2", view === "Día" ? "grid-cols-1" : "grid-cols-7")}>
          {days.map((d) => (
            <div key={d} className={cn("min-h-24 rounded-xl border border-border p-2 text-xs", d === 24 && "ring-2 ring-primary")}>
              <div className="mb-1 font-semibold">{d}</div>
              {events.filter((e) => e.day === d).map((e) => <div key={e.title} className={cn("mb-1 truncate rounded-md px-1.5 py-1", e.team ? "bg-primary/15 text-accent-foreground" : "bg-success/15")}>{e.time} {e.title}</div>)}
            </div>
          ))}
        </div>
      </Glass>
    </>
  );
}
