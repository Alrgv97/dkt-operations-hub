import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { FileCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/ui";
import { SourceButton, SyncStrip } from "@/components/app/operational-ui";
import { EnrollmentWizard } from "@/components/app/EnrollmentWizard";
import { useOperations } from "@/components/app/OperationsContext";
import { enrollColumns } from "@/lib/data";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/enrolamientos")({ head: () => seo("Enrolamientos inteligentes", "Solicitud guiada, validación de identidad, plazo de 24 horas y seguimiento de visitantes."), component: Page });
function Page() {
  const { visitors, moveVisitor } = useOperations();
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  return <><PageHeader title="Enrolamientos inteligentes" subtitle="Bodenor Flexcenter · Seguimiento de visitantes · Demostración" actions={<div className="flex flex-wrap gap-2"><SourceButton document="Enrolamientos Bodenor Flexcenter" /><Button onClick={() => setOpen(true)}><UserPlus />Nuevo enrolamiento</Button></div>} /><SyncStrip document="Enrolamientos Bodenor Flexcenter" />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{enrollColumns.map((column) => <section key={column} onDragOver={(e) => { e.preventDefault(); setOver(column); }} onDragLeave={() => setOver(null)} onDrop={() => { if (drag) moveVisitor(drag, column); setOver(null); setDrag(null); }} className={cn("min-h-72 border-t-2 border-primary bg-muted/50 p-3 transition-colors", over === column && "ring-2 ring-primary")}><h2 className="mb-4 flex justify-between text-sm font-semibold">{column}<span className="text-muted-foreground">{visitors.filter((visitor) => visitor.col === column).length}</span></h2><div className="space-y-3">{visitors.filter((visitor) => visitor.col === column).map((visitor) => <motion.article layout key={visitor.name} draggable onDragStart={() => setDrag(visitor.name)} onDragEnd={() => { setDrag(null); setOver(null); }} className="cursor-grab rounded-lg border border-border bg-popover p-3 text-sm shadow-sm active:cursor-grabbing"><h3 className="break-words font-semibold">{visitor.name}</h3><p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><FileCheck className="size-3.5" />Documentación {visitor.docs}</p><label className="mt-4 block text-[10px] text-muted-foreground">Etapa demo<select className="op-input mt-1 py-1.5 text-xs" value={visitor.col} aria-label={`Etapa de ${visitor.name}`} onChange={(e) => moveVisitor(visitor.name, e.target.value)}>{enrollColumns.map((stage) => <option key={stage}>{stage}</option>)}</select></label></motion.article>)}</div></section>)}</div>{open && <EnrollmentWizard onClose={() => setOpen(false)} />}
  </>;
}
