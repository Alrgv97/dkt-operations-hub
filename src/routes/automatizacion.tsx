import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, Download, File, Loader2, Play, RotateCcw, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/ui";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { downloadText } from "@/lib/download";
export const Route = createFileRoute("/automatizacion")({ head: () => seo("Centro de automatización", "Carga de Excel, PDF, Word y CSV con proceso simulado y reporte descargable."), component: Page });
const steps = ["Analizando", "Procesando", "Optimizando", "Ejecutando scripts", "Documento generado"];
function Page() {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState(-1);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [report, setReport] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const running = step >= 0 && step < steps.length - 1;
  const done = step === steps.length - 1;
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const select = (next: File) => {
    clear(); setStep(-1); setReport("");
    if (!/\.(xlsx?|pdf|docx?|csv)$/i.test(next.name)) { setError("Seleccioná un archivo Excel, PDF, Word o CSV."); setFile(null); return; }
    setError(""); setFile(next);
  };
  const run = () => {
    if (!file || running) return;
    clear(); setStep(0);
    steps.slice(1).forEach((_, index) => { timers.current.push(setTimeout(() => {
      setStep(index + 1);
      if (index + 1 === steps.length - 1) setReport(`DKT LOGISTICS · REPORTE DE AUTOMATIZACIÓN DEMO\n\nArchivo: ${file.name}\nTipo: ${file.type || "No informado"}\nTamaño: ${file.size} bytes\nFecha: ${new Date().toLocaleString("es-CL")}\n\nEtapas simuladas:\n${steps.map((label, i) => `${i + 1}. ${label}`).join("\n")}\n\nResultado: reporte de demostración generado.\nEl contenido del archivo original no fue transformado.\nNo se ejecutaron scripts Python ni JavaScript sobre el archivo.\nGoogle Workspace y el procesamiento documental real están desconectados.\n`);
    }, (index + 1) * 700)); });
  };
  return <><PageHeader title="Centro de automatización" subtitle="Excel · PDF · Word · CSV" /><div className="mb-6 border-l-4 border-warning bg-warning/15 p-3 text-sm">Proceso de demostración · Genera un reporte descargable, no modifica el archivo original ni ejecuta scripts.</div>
    <div className="grid gap-6 xl:grid-cols-2"><section><h2 className="mb-4 font-display font-semibold">Archivo de entrada</h2><label onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); const next = e.dataTransfer.files[0]; if (next) select(next); }} className={cn("flex min-h-56 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-primary/40 bg-card/50 p-5 text-center transition-colors", dragging && "bg-accent ring-2 ring-primary")}><UploadCloud className="size-10 text-primary" /><span className="font-semibold">Arrastrá o seleccioná un archivo</span><span className="text-xs text-muted-foreground">.xlsx · .xls · .pdf · .docx · .doc · .csv</span><input aria-label="Archivo para automatización" type="file" accept=".xlsx,.xls,.pdf,.doc,.docx,.csv" className="sr-only" onChange={(e) => { const next = e.target.files?.[0]; if (next) select(next); e.target.value = ""; }} /></label>{file && <div className="mt-4 flex items-center gap-3 border-y py-4"><File className="size-6 shrink-0 text-primary" /><div className="min-w-0"><p className="break-all text-sm font-semibold">{file.name}</p><p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB · Archivo local, no enviado</p></div></div>}{error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}<div className="mt-4 flex flex-wrap gap-2"><Button disabled={!file || running} onClick={run}><Play />{done ? "Procesar de nuevo" : "Iniciar proceso demo"}</Button>{file && <Button variant="outline" onClick={() => { clear(); setStep(-1); setReport(""); setFile(null); }}><RotateCcw />{running ? "Cancelar" : "Limpiar"}</Button>}</div></section>
    <section className="border-t border-border pt-4 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0"><h2 className="mb-5 font-display font-semibold">Estado del proceso</h2><ol className="space-y-5" aria-live="polite">{steps.map((label, index) => <li key={label} className={cn("flex items-center gap-3 text-sm", index > step && "text-muted-foreground")}><span className={cn("grid size-8 shrink-0 place-items-center rounded-full", index < step || done ? "bg-success/15 text-success" : index === step ? "bg-primary text-primary-foreground" : "bg-muted")}>{index < step || done ? <Check className="size-4" /> : index === step ? <Loader2 className="size-4 animate-spin" /> : index + 1}</span><span>{label}{index === 3 && <span className="ml-2 text-xs text-muted-foreground">Simulación</span>}</span></li>)}</ol>{done && <div className="mt-6 border-l-4 border-success bg-success/10 p-3 text-sm"><b>Reporte de demostración listo</b><p className="mt-1 text-xs">Archivo original conservado sin cambios.</p></div>}<Button disabled={!done || !report} onClick={() => downloadText(`reporte-demo-${file?.name ?? "archivo"}.txt`, report)} className="mt-6"><Download />Descargar resultado demo</Button></section></div>
  </>;
}
