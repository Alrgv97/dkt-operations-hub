import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, Search, Package, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kpi, PageHeader, Pill, Table } from "@/components/app/ui";
import { SourceButton, SyncStrip, Field } from "@/components/app/operational-ui";
import { InventoryMovement } from "@/components/app/InventoryMovement";
import { useOperations } from "@/components/app/OperationsContext";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/insumos")({ head: () => seo("Centro de inventario inteligente", "Stock, ubicaciones, criticidad, movimientos guiados e historial de Acogida."), component: Page });
function Page() {
  const { inventory, movements } = useOperations();
  const [direction, setDirection] = useState<"Entrada" | "Salida" | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [location, setLocation] = useState("Todas");
  const [critical, setCritical] = useState("Todos");
  const [view, setView] = useState("Stock");
  const filtered = inventory.filter((item) => item.item.toLocaleLowerCase().includes(query.toLocaleLowerCase()) && (category === "Todas" || item.category === category) && (location === "Todas" || item.location === location) && (critical === "Todos" || (critical === "Bajo stock" ? item.stock < item.min : item.stock >= item.min)));
  return <>
    <PageHeader title="Centro de inventario inteligente" subtitle="Acogida · Stock y movimientos de la sesión demo" actions={<div className="flex flex-wrap gap-2"><SourceButton document="Inventario de insumos" /><Button variant="outline" onClick={() => setDirection("Salida")}><ArrowUpFromLine />Registrar salida</Button><Button onClick={() => setDirection("Entrada")}><ArrowDownToLine />Registrar entrada</Button></div>} />
    <SyncStrip document="Inventario de insumos" />
    <div className="mb-6 grid gap-3 sm:grid-cols-3"><Kpi label="Stock actual" value={String(inventory.reduce((sum, item) => sum + item.stock, 0))} hint="unidades · todas las ubicaciones" /><Kpi label="Alertas de stock" value={String(inventory.filter((item) => item.stock < item.min).length)} hint="insumos por debajo del mínimo" status="warn" /><Kpi label="Movimientos de la sesión" value={String(movements.length)} hint="entradas y salidas registradas" status="ok" /></div>
    <div className="mb-4 flex gap-2"><Button variant={view === "Stock" ? "default" : "outline"} onClick={() => setView("Stock")}><Package />Stock</Button><Button variant={view === "Historial" ? "default" : "outline"} onClick={() => setView("Historial")}><History />Historial</Button></div>
    {view === "Stock" ? <><div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Field label="Buscar insumo"><div className="relative"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><input className="op-input pl-9" placeholder="Nombre del insumo" value={query} onChange={(e) => setQuery(e.target.value)} /></div></Field><Field label="Categoría"><select className="op-input" value={category} onChange={(e) => setCategory(e.target.value)}>{["Todas", ...new Set(inventory.map((item) => item.category))].map((value) => <option key={value}>{value}</option>)}</select></Field><Field label="Ubicación"><select className="op-input" value={location} onChange={(e) => setLocation(e.target.value)}>{["Todas", ...new Set(inventory.map((item) => item.location))].map((value) => <option key={value}>{value}</option>)}</select></Field><Field label="Criticidad"><select className="op-input" value={critical} onChange={(e) => setCritical(e.target.value)}>{["Todos", "Bajo stock", "Correcto"].map((value) => <option key={value}>{value}</option>)}</select></Field></div><div className="border-y border-border bg-card/50 py-2"><Table head={["Insumo", "Categoría / ubicación", "Stock", "Mínimo", "Estado"]} rows={filtered.map((item) => [<b key="i">{item.item}</b>, <span key="c" className="text-xs">{item.category}<span className="block text-muted-foreground">{item.location}</span></span>, <strong key="n" className="font-display text-lg">{item.stock}</strong>, item.min, <Pill key="p" status={item.stock < item.min ? "warn" : "ok"}>{item.stock < item.min ? "Bajo stock" : "Correcto"}</Pill>])} />{!filtered.length && <p className="py-10 text-center text-sm text-muted-foreground">No hay insumos con estos filtros.</p>}</div><p className="mt-3 text-xs text-muted-foreground">{filtered.length} de {inventory.length} insumos · Ubicaciones y categorías de ejemplo</p></> : movements.length ? <Table head={["Movimiento", "Insumo / ubicación", "Cantidad", "Stock", "Usuario / fecha", "Motivo"]} rows={movements.map((movement) => [<Pill key="p" status={movement.direction === "Entrada" ? "ok" : "info"}>{movement.direction}</Pill>, <span key="i">{movement.item}<span className="block text-xs text-muted-foreground">{movement.location}</span></span>, movement.quantity, `${movement.before} → ${movement.after}`, <span key="u">{movement.user}<span className="block text-xs text-muted-foreground">{movement.date}</span></span>, movement.note || "—"])} /> : <div className="border-y py-14 text-center"><History className="mx-auto mb-3 size-8 text-muted-foreground" /><h2 className="font-display text-lg font-semibold">Sin movimientos en esta sesión</h2></div>}
    {direction && <InventoryMovement direction={direction} onClose={() => setDirection(null)} />}
  </>;
}
