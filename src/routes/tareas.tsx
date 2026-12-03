import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Glass, PageHeader, Pill, Table, textStatus } from "@/components/app/ui";
import { tasks as initial, taskStatuses, type TaskStatus } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/tareas")({
  head: () => seo("Tareas", "Crear, asignar y seguir tareas del equipo."),
  component: Page,
});

function Page() {
  const [tasks, setTasks] = useState(initial);
  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState("");
  const [due, setDue] = useState("");
  return (
    <>
      <PageHeader title="Tareas" subtitle="Pendiente · En proceso · Completada · Bloqueada" />
      <Glass className="mb-4" title="Crear tarea">
        <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); if (!title) return; setTasks([{ title, owner: owner || "Sin asignar", due: due || "—", status: "Pendiente" }, ...tasks]); setTitle(""); setOwner(""); setDue(""); }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nueva tarea" className="flex-1 rounded-xl border border-input bg-popover px-3 py-2 text-sm" />
          <input value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Responsable" className="rounded-xl border border-input bg-popover px-3 py-2 text-sm" />
          <input value={due} onChange={(e) => setDue(e.target.value)} type="date" className="rounded-xl border border-input bg-popover px-3 py-2 text-sm" />
          <button className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">Crear</button>
        </form>
      </Glass>
      <Glass title="Listado de tareas" defaultOpen>
        <Table head={["Tarea", "Responsable", "Fecha límite", "Estado"]} rows={tasks.map((t, i) => [
          <b key="t">{t.title}</b>, t.owner, t.due,
          <div key="s" className="flex items-center gap-2"><Pill status={textStatus(t.status)}>{t.status}</Pill>
            <select value={t.status} onChange={(e) => setTasks(tasks.map((x, j) => (j === i ? { ...x, status: e.target.value as TaskStatus } : x)))} className="rounded-lg border border-input bg-popover px-1 py-0.5 text-xs">{taskStatuses.map((s) => <option key={s}>{s}</option>)}</select></div>,
        ])} />
      </Glass>
    </>
  );
}
