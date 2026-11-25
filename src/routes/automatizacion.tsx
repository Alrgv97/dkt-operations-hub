import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Download, Loader2, UploadCloud } from "lucide-react";
import { Glass, PageHeader } from "@/components/app/ui";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/automatizacion")({
  head: () => seo("Centro de automatización", "Procesamiento documental de Excel, PDF, Word y CSV."),
  component: Page,
});

const steps = ["Analizando", "Procesando", "Optimizando", "Ejecutando scripts", "Documento generado"];
function Page() {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState(-1);
  const run = (f: File) => {
    setFile(f); setStep(0);
    steps.forEach((_, i) => setTimeout(() => setStep(i), i * 900));
  };
  const done = step === steps.length - 1;
  return (
    <>
      <PageHeader title="Centro de automatización" subtitle="Carga Excel, PDF, Word o CSV para procesarlos." />
      <div className="grid gap-4 xl:grid-cols-2">
        <Glass>
          <label className="flex h-64 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-primary/40 text-center transition-colors hover:bg-accent/40">
            <UploadCloud className="size-10 text-primary" />
            <div className="font-medium">{file ? file.name : "Arrastra o selecciona un archivo"}</div>
            <div className="text-xs text-muted-foreground">.xlsx · .pdf · .docx · .csv</div>
            <input type="file" accept=".xlsx,.xls,.pdf,.doc,.docx,.csv" className="hidden" onChange={(e) => e.target.files?.[0] && run(e.target.files[0])} />
          </label>
        </Glass>
        <Glass>
          <h2 className="mb-4 font-display font-semibold">Estado del proceso</h2>
          <div className="space-y-3">
            {steps.map((s, i) => (
              <motion.div key={s} animate={{ opacity: i <= step ? 1 : 0.4 }} className="flex items-center gap-3 text-sm">
                <span className={cn("grid size-7 place-items-center rounded-full", i < step || done ? "bg-success text-primary-foreground" : i === step ? "bg-primary text-primary-foreground" : "bg-muted")}>
                  {i < step || done ? <Check className="size-4" /> : i === step ? <Loader2 className="size-4 animate-spin" /> : i + 1}
                </span>{s}
              </motion.div>
            ))}
          </div>
          <button disabled={!done} className="mt-6 flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"><Download className="size-4" />Descargar resultado</button>
          <p className="mt-3 text-xs text-muted-foreground">Vista previa del flujo: la ejecución real de scripts Python/JavaScript se conectará en el backend.</p>
        </Glass>
      </div>
    </>
  );
}
