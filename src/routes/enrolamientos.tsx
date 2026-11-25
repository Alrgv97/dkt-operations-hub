import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { FileCheck } from "lucide-react";
import { PageHeader } from "@/components/app/ui";
import { enrollColumns, enrollments } from "@/lib/data";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/enrolamientos")({
  head: () => seo("Enrolamientos", "Registro y seguimiento de enrolamientos en tablero Kanban."),
  component: Page,
});

function Page() {
  const [items, setItems] = useState(enrollments);
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  return (
    <>
      <PageHeader title="Enrolamientos" subtitle="Arrastra las tarjetas para cambiar de etapa." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {enrollColumns.map((col) => (
          <div key={col} onDragOver={(e) => { e.preventDefault(); setOver(col); }} onDragLeave={() => setOver(null)}
            onDrop={() => { setItems((p) => p.map((x) => (x.name === drag ? { ...x, col } : x))); setOver(null); }}
            className={cn("glass min-h-80 p-3 transition-colors", over === col && "ring-2 ring-primary")}>
            <div className="mb-3 flex justify-between px-1 text-sm font-semibold">{col}<span className="text-muted-foreground">{items.filter((x) => x.col === col).length}</span></div>
            <div className="space-y-2">
              {items.filter((x) => x.col === col).map((x) => (
                <motion.div layout key={x.name} draggable onDragStart={() => setDrag(x.name)} className="cursor-grab rounded-xl border border-border bg-popover p-3 text-sm shadow-sm active:cursor-grabbing">
                  <div className="font-medium">{x.name}</div>
                  <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><FileCheck className="size-3.5" />Documentación {x.docs}</div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
