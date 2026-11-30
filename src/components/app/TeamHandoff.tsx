import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Circle, ClipboardList, Minus, Pencil, Plus, Target, X } from "lucide-react";
import { Glass } from "@/components/app/ui";
import { useOperations } from "@/components/app/OperationsContext";
import type { HandoffHorizon, ObjectivePeriod, TeamObjective } from "@/lib/data";
import { getObjectiveCompletion, getWeekStartKey, shiftLocalDate } from "@/lib/operations";

const horizons: HandoffHorizon[] = ["Próximo turno", "Próximo día", "Próxima semana"];
const history = [{ label: "09 nov", value: 68 }, { label: "16 nov", value: 82 }, { label: "23 nov", value: 74 }];

function shortDate(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  if (!year || !month || !day) return dateKey;
  return new Intl.DateTimeFormat("es-CL", { day: "2-digit", month: "short" }).format(new Date(year, month - 1, day, 12)).replace(".", "");
}

export function TeamHandoff() {
  const { profile, objectives, addObjective, saveObjective, priorities, addPriority, togglePriority } = useOperations();
  const [period, setPeriod] = useState<ObjectivePeriod>("Día");
  const [day, setDay] = useState("2026-11-30");
  const [week, setWeek] = useState("2026-11-30");
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("1");
  const [priority, setPriority] = useState("");
  const [horizon, setHorizon] = useState<HandoffHorizon>("Próximo turno");
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState({ title: "", owner: "", target: 1, completed: 0 });
  const date = period === "Día" ? day : week;
  const visible = objectives.filter((item) => item.period === period && item.date === date);
  const weekly = objectives.filter((item) => item.period === "Semana" && item.date === week);
  const completion = getObjectiveCompletion(visible);
  const chart = useMemo(() => [...history, { label: shortDate(week), value: getObjectiveCompletion(weekly) }], [week, weekly]);

  const moveDate = (direction: number) => {
    if (period === "Día") setDay((value) => shiftLocalDate(value, direction));
    else setWeek((value) => shiftLocalDate(value, direction * 7));
  };
  const changePeriod = (value: ObjectivePeriod) => {
    setPeriod(value);
    if (value === "Semana") setWeek(getWeekStartKey(day));
    setAdding(false);
    setEditing(null);
  };
  const submitObjective = () => {
    const ok = addObjective({ title, owner: profile?.name ?? "Equipo Acogida", target: Number(target), completed: 0, period, date });
    if (ok) { setTitle(""); setTarget("1"); setAdding(false); }
  };
  const beginEdit = (item: TeamObjective) => {
    setEditing(item.id);
    setDraft({ title: item.title, owner: item.owner, target: item.target, completed: item.completed });
  };
  const submitPriority = () => {
    if (addPriority(priority, horizon)) setPriority("");
  };

  return (
    <Glass className="xl:col-span-2" delay={0.1}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2"><Target className="size-5 text-primary" /><h2 className="font-display font-semibold">Objetivos del equipo</h2></div>
          <p className="mt-1 text-xs text-muted-foreground">Seguimiento editable y pasada operativa · datos de demostración</p>
        </div>
        <div className="flex rounded-xl border border-border bg-popover/70 p-1" aria-label="Período de objetivos">
          {(["Día", "Semana"] as const).map((item) => <button key={item} type="button" onClick={() => changePeriod(item)} aria-pressed={period === item} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${period === item ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{item}</button>)}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(240px,.85fr)]">
        <div className="min-w-0 rounded-2xl border border-border bg-muted/20 p-3">
          <div className="mb-1 flex items-center justify-between gap-2 px-1">
            <div><p className="text-xs text-muted-foreground">Cumplimiento semanal</p><p className="mt-0.5 font-display text-2xl font-bold">{getObjectiveCompletion(weekly)}%</p></div>
            <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">En seguimiento</span>
          </div>
          <div className="h-40" aria-label="Gráfico de porcentaje de objetivos logrados por semana">
            <ResponsiveContainer>
              <BarChart data={chart} margin={{ top: 12, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
                <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                <YAxis domain={[0, 100]} ticks={[0, 50, 100]} axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                <Tooltip cursor={{ fill: "var(--accent)", opacity: 0.25 }} formatter={(value) => [`${value}%`, "Logrado"]} contentStyle={{ background: "var(--popover)", color: "var(--foreground)", borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                <Bar dataKey="value" fill="var(--chart-1)" radius={[7, 7, 2, 2]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <section className="min-w-0 rounded-2xl border border-border bg-muted/20 p-4" aria-labelledby="handoff-title">
          <div className="mb-3 flex items-center gap-2"><ClipboardList className="size-4 text-primary-glow" /><h3 id="handoff-title" className="text-sm font-semibold">Pasada y prioridades</h3></div>
          <div className="max-h-36 space-y-2 overflow-y-auto pr-1">
            {priorities.map((item) => <button key={item.id} type="button" onClick={() => togglePriority(item.id)} aria-pressed={item.done} className="flex w-full items-start gap-2 rounded-xl p-1.5 text-left transition-colors hover:bg-accent/30">
              {item.done ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}
              <span className="min-w-0"><span className={`block text-xs leading-5 ${item.done ? "text-muted-foreground line-through" : ""}`}>{item.text}</span><span className="text-[10px] font-medium text-primary-glow">{item.horizon}</span></span>
            </button>)}
          </div>
          <div className="mt-3 flex gap-2">
            <input value={priority} onChange={(event) => setPriority(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") submitPriority(); }} placeholder="Añadir pendiente" aria-label="Nueva prioridad" className="op-input min-w-0 flex-1 px-2.5 py-2 text-xs" />
            <button type="button" onClick={submitPriority} aria-label="Guardar prioridad" className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform hover:scale-105"><Plus className="size-4" /></button>
          </div>
          <select value={horizon} onChange={(event) => setHorizon(event.target.value as HandoffHorizon)} aria-label="Plazo de la prioridad" className="op-input mt-2 px-2.5 py-2 text-xs">{horizons.map((item) => <option key={item}>{item}</option>)}</select>
        </section>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => moveDate(-1)} aria-label={period === "Día" ? "Día anterior" : "Semana anterior"} className="grid size-8 place-items-center rounded-lg border border-border hover:bg-accent"><ChevronLeft className="size-4" /></button>
            <div className="min-w-32 text-center"><p className="text-xs font-semibold">{period === "Día" ? shortDate(day) : `Semana del ${shortDate(week)}`}</p><p className="text-[10px] text-muted-foreground">{completion}% logrado en esta vista</p></div>
            <button type="button" onClick={() => moveDate(1)} aria-label={period === "Día" ? "Día siguiente" : "Semana siguiente"} className="grid size-8 place-items-center rounded-lg border border-border hover:bg-accent"><ChevronRight className="size-4" /></button>
          </div>
          <button type="button" onClick={() => setAdding((value) => !value)} className="inline-flex items-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary-glow hover:bg-primary/20"><Plus className="size-3.5" />Nuevo objetivo</button>
        </div>

        {adding && <div className="mb-3 flex flex-wrap gap-2 rounded-xl border border-primary/30 bg-primary/5 p-3">
          <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Nombre del objetivo" aria-label="Nombre del objetivo" className="op-input min-w-48 flex-1 py-2 text-xs" />
          <input value={target} onChange={(event) => setTarget(event.target.value)} type="number" min="1" step="1" aria-label="Meta del objetivo" className="op-input w-24 py-2 text-xs" />
          <button type="button" onClick={submitObjective} className="rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">Agregar</button>
        </div>}

        <div className="space-y-2">
          {visible.map((item) => <div key={item.id} className="rounded-xl border border-border bg-popover/35 p-3">
            {editing === item.id ? <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(130px,.6fr)_80px_80px_auto]">
              <input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} aria-label="Editar nombre" className="op-input py-2 text-xs" />
              <input value={draft.owner} onChange={(event) => setDraft({ ...draft, owner: event.target.value })} aria-label="Editar responsable" className="op-input py-2 text-xs" />
              <input value={draft.target} onChange={(event) => setDraft({ ...draft, target: Number(event.target.value) })} type="number" min="1" aria-label="Editar meta" className="op-input py-2 text-xs" />
              <input value={draft.completed} onChange={(event) => setDraft({ ...draft, completed: Number(event.target.value) })} type="number" min="0" aria-label="Editar logrado" className="op-input py-2 text-xs" />
              <div className="flex gap-1"><button type="button" aria-label="Guardar objetivo" onClick={() => { if (saveObjective(item.id, draft)) setEditing(null); }} className="grid size-9 place-items-center rounded-lg bg-success/15 text-success"><Check className="size-4" /></button><button type="button" aria-label="Cancelar edición" onClick={() => setEditing(null)} className="grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground"><X className="size-4" /></button></div>
            </div> : <>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0"><p className="truncate text-sm font-medium">{item.title}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{item.owner}</p></div>
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" aria-label={`Restar avance a ${item.title}`} onClick={() => saveObjective(item.id, { completed: item.completed - 1 })} className="grid size-7 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-accent"><Minus className="size-3.5" /></button>
                  <span className="min-w-14 text-center font-display text-sm font-bold">{item.completed}<span className="font-normal text-muted-foreground">/{item.target}</span></span>
                  <button type="button" aria-label={`Sumar avance a ${item.title}`} onClick={() => saveObjective(item.id, { completed: item.completed + 1 })} className="grid size-7 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-accent"><Plus className="size-3.5" /></button>
                  <button type="button" aria-label={`Editar ${item.title}`} onClick={() => beginEdit(item)} className="ml-1 grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"><Pencil className="size-3.5" /></button>
                </div>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-primary transition-all" style={{ width: `${getObjectiveCompletion([item])}%` }} /></div>
            </>}
          </div>)}
          {visible.length === 0 && <div className="rounded-xl border border-dashed border-border py-6 text-center text-xs text-muted-foreground">No hay objetivos para esta fecha. Agrega el primero para iniciar la pasada.</div>}
        </div>
      </div>
    </Glass>
  );
}
