import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Loader2, Send, Sparkles, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDemoAnswer, demoAnswers } from "@/lib/operations";

type Message = { id: number; question: string; answer: string; source: string; excerpt: string };
export function Copilot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [messages, pending, open]);
  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || pending) return;
    setQuestion(""); setPending(clean);
    timer.current = setTimeout(() => {
      setMessages((old) => [...old, { id: Date.now(), question: clean, ...getDemoAnswer(clean) }]);
      setPending("");
    }, 650);
  };
  return <>
    <AnimatePresence>{open && <motion.section role="dialog" aria-label="Agente DKT Operations" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="copilot-panel fixed z-50 flex flex-col overflow-hidden rounded-lg border border-border bg-popover shadow-xl">
      <header className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-primary-foreground"><h2 className="flex items-center gap-2 font-display text-sm font-semibold"><Sparkles className="size-4" />Agente DKT Operations</h2><div className="flex"><Button size="icon" variant="ghost" title="Borrar conversación" aria-label="Borrar conversación" disabled={!!pending} onClick={() => setMessages([])}><Trash2 /></Button><Button size="icon" variant="ghost" aria-label="Cerrar agente" onClick={() => setOpen(false)}><X /></Button></div></header>
      <div className="border-b border-border bg-warning/15 px-4 py-2 text-[11px]">Respuestas simuladas · Fuentes oficiales sin conectar</div>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
        {!messages.length && !pending && <><h3 className="font-display text-lg font-semibold">¿Qué revisamos hoy?</h3><div className="flex flex-col items-start gap-2">{demoAnswers.map((item) => <Button key={item.question} variant="outline" className="h-auto w-full justify-start whitespace-normal py-3 text-left text-xs" onClick={() => send(item.question)}>{item.question}</Button>)}</div></>}
        {messages.map((message) => <div key={message.id} className="space-y-3 text-sm"><div className="ml-7 rounded-lg bg-primary p-3 text-primary-foreground">{message.question}</div><div className="space-y-3 border-l-2 border-primary pl-3"><p>{message.answer}</p><details className="bg-muted p-3 text-xs"><summary className="cursor-pointer font-semibold"><BookOpen className="mr-1 inline size-3.5" />Fuente de demostración</summary><p className="mt-2 font-medium">{message.source}</p><blockquote className="mt-2 text-muted-foreground">“{message.excerpt}”</blockquote><p className="mt-2 text-muted-foreground">Basado en el brief de la maqueta, no en un documento oficial verificado.</p></details></div></div>)}
        {pending && <div className="space-y-3 text-sm"><div className="ml-7 rounded-lg bg-primary p-3 text-primary-foreground">{pending}</div><div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="size-4 animate-spin" />Preparando respuesta de demostración…</div></div>}<div ref={end} />
      </div>
      <form className="flex shrink-0 items-center gap-2 border-t border-border p-3" onSubmit={(e) => { e.preventDefault(); send(question); }}><input aria-label="Pregunta al asistente" placeholder="Preguntá sobre tu operación…" maxLength={1000} value={question} onChange={(e) => setQuestion(e.target.value)} className="op-input" /><Button type="submit" size="icon" aria-label="Enviar pregunta" disabled={!question.trim() || !!pending} className="shrink-0"><Send /></Button></form>
    </motion.section>}</AnimatePresence>
    <Button onClick={() => setOpen((value) => !value)} className="fixed bottom-4 right-4 z-50 rounded-full shadow-xl sm:bottom-6 sm:right-6" aria-label={open ? "Ocultar agente IA" : "Abrir agente IA"}><Sparkles />Copilot</Button>
  </>;
}
