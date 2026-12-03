import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { History, PencilLine } from "lucide-react";
import { Glass, PageHeader, Table } from "@/components/app/ui";
import { documents } from "@/lib/data";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/documentos")({
  head: () => seo("Documentos", "Biblioteca documental con versionado, filtros y auditoría."),
  component: Docs,
});

const cats = ["Todos", "Juegos y reglamentos", "Permanentes", "Acogida", "Insumos"];

function Docs() {
  const [cat, setCat] = useState("Todos");
  const [q, setQ] = useState("");
  const list = documents.filter((d) => (cat === "Todos" || d.cat === cat) && d.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Módulo documental" subtitle="Documentos oficiales sincronizados con Google Workspace. Edición guiada con control de cambios." />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={cn("rounded-full px-3 py-1.5 text-sm transition-colors", cat === c ? "bg-graphite text-graphite-foreground" : "glass")}>{c}</button>)}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Búsqueda avanzada…" className="glass ml-auto px-3 py-1.5 text-sm outline-none" />
      </div>
      <Glass title="Biblioteca documental" defaultOpen>
        <Table head={["Documento", "Categoría", "Versión", "Actualizado", "Responsable", "Origen", ""]} rows={list.map((d) => [
          <b key="n">{d.name}</b>, d.cat, <span key="v" className="rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">{d.version}</span>, d.updated, d.owner, d.source,
          <div key="a" className="flex gap-1 text-muted-foreground"><button title="Edición guiada" className="rounded-lg p-1.5 hover:bg-accent"><PencilLine className="size-4" /></button><button title="Historial" className="rounded-lg p-1.5 hover:bg-accent"><History className="size-4" /></button></div>,
        ])} />
      </Glass>
    </>
  );
}
