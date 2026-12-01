import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { supplies, enrollments, teamObjectives, handoffPriorities, type HandoffHorizon, type HandoffPriority, type TeamObjective } from "@/lib/data";
import { getStockAfterMovement, normalizeObjectiveProgress, type PlanningSchedule } from "@/lib/operations";

type Profile = { name: string; role: string };
export type DevelopmentStatus = "ready" | "wip";
export type SyncEntry = { id: number; document: string; action: string; user: string; date: string; stage: string; state: "pending" | "ok" | "error" };
export type InventoryItem = (typeof supplies)[number] & { category: string; location: string };
export type Movement = { id: number; item: string; direction: "Entrada" | "Salida"; quantity: number; before: number; after: number; user: string; date: string; location: string; note: string };
type ObjectiveEdit = Partial<Pick<TeamObjective, "title" | "owner" | "target" | "completed">>;
type Operations = {
  sectionStatuses: Record<string, DevelopmentStatus>;
  setSectionStatus: (section: string, status: DevelopmentStatus) => void;
  profile: Profile | null;
  signIn: (p: Profile) => void;
  signOut: () => void;
  entries: SyncEntry[];
  stage: string;
  sync: (document: string, action: string, error?: boolean) => void;
  retry: (id: number) => void;
  inventory: InventoryItem[];
  movements: Movement[];
  recordMovement: (item: string, quantity: number, direction: "Entrada" | "Salida", note: string) => boolean;
  visitors: typeof enrollments;
  addVisitor: (name: string, docs: string) => void;
  moveVisitor: (name: string, col: string) => void;
  schedule: PlanningSchedule;
  saveShift: (name: string, date: string, shift: string) => void;
  objectives: TeamObjective[];
  addObjective: (objective: Omit<TeamObjective, "id">) => boolean;
  saveObjective: (id: number, patch: ObjectiveEdit) => boolean;
  priorities: HandoffPriority[];
  addPriority: (text: string, horizon: HandoffHorizon) => boolean;
  togglePriority: (id: number) => void;
};
const Context = createContext<Operations | null>(null);

export function OperationsProvider({ children }: { children: ReactNode }) {
  const [sectionStatuses, setSectionStatuses] = useState<Record<string, DevelopmentStatus>>({});
  const setSectionStatus = (section: string, status: DevelopmentStatus) => {
    setSectionStatuses((old) => ({ ...old, [section]: status }));
  };
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<SyncEntry[]>([]);
  const [stage, setStage] = useState("");
  const [inventory, setInventory] = useState<InventoryItem[]>(supplies.map((item, i) => ({ ...item, category: i < 3 ? "Protección personal" : "Embalaje", location: i < 3 ? "Acogida" : "Bodega" })));
  const [movements, setMovements] = useState<Movement[]>([]);
  const [visitors, setVisitors] = useState(enrollments);
  const [schedule, setSchedule] = useState<PlanningSchedule>({});
  const [objectives, setObjectives] = useState<TeamObjective[]>(teamObjectives);
  const [priorities, setPriorities] = useState<HandoffPriority[]>(handoffPriorities);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sequence = useRef(100);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const sync = (document: string, action: string, error = false) => {
    const id = ++sequence.current;
    const entry: SyncEntry = { id, document, action, user: profile?.name ?? "Visitante demo", date: new Date().toLocaleString("es-CL"), stage: "Sincronizando con Google Workspace...", state: "pending" };
    setEntries((old) => [entry, ...old]);
    setStage("Sincronizando con Google Workspace...");
    ["Validando cambios...", "Actualizando documento oficial...", error ? "Error de sincronización" : "Sincronización completada"].forEach((text, index) => {
      timers.current.push(setTimeout(() => {
        if (sequence.current === id) setStage(text);
        setEntries((old) => old.map((row) => row.id === id ? { ...row, stage: text, state: index === 2 ? error ? "error" : "ok" : "pending" } : row));
      }, (index + 1) * 700));
    });
  };
  const retry = (id: number) => {
    const row = entries.find((entry) => entry.id === id);
    if (!row) return;
    sync(row.document, `Reintento · ${row.action}`);
  };
  const recordMovement = (name: string, quantity: number, direction: "Entrada" | "Salida", note: string) => {
    const item = inventory.find((row) => row.item === name);
    if (!item) return false;
    const after = getStockAfterMovement(item.stock, quantity, direction);
    if (after === null) return false;
    setInventory((old) => old.map((row) => row.item === name ? { ...row, stock: after } : row));
    setMovements((old) => [{ id: ++sequence.current, item: name, direction, quantity, before: item.stock, after, user: profile?.name ?? "Visitante demo", date: new Date().toLocaleString("es-CL"), location: item.location, note }, ...old]);
    sync("Inventario de insumos", `${direction} · ${quantity} ${name}`);
    return true;
  };
  const addVisitor = (name: string, docs: string) => {
    setVisitors((old) => [...old, { name, docs, col: "Registro" }]);
    sync("Enrolamientos Bodenor Flexcenter", `Solicitud de ${name}`);
  };
  const moveVisitor = (name: string, col: string) => {
    setVisitors((old) => old.map((item) => item.name === name ? { ...item, col } : item));
    sync("Enrolamientos Bodenor Flexcenter", `${name} → ${col}`);
  };
  const saveShift = (name: string, date: string, shift: string) => {
    setSchedule((old) => ({ ...old, [name]: { ...old[name], [date]: shift } }));
    sync("Planning Permanencias V2.1", `Turno de ${name} · ${date} → ${shift}`);
  };
  const addObjective = (objective: Omit<TeamObjective, "id">) => {
    const progress = normalizeObjectiveProgress(objective.target, objective.completed);
    if (!objective.title.trim() || !progress) return false;
    const item = { ...objective, ...progress, id: ++sequence.current, title: objective.title.trim(), owner: objective.owner.trim() || "Equipo Acogida" };
    setObjectives((old) => [...old, item]);
    sync("Pasada de turno Acogida", `Nuevo objetivo ${objective.period.toLowerCase()} · ${item.title}`);
    return true;
  };
  const saveObjective = (id: number, patch: ObjectiveEdit) => {
    const item = objectives.find((objective) => objective.id === id);
    if (!item || patch.title?.trim() === "") return false;
    const progress = normalizeObjectiveProgress(patch.target ?? item.target, patch.completed ?? item.completed);
    if (!progress) return false;
    const updated = { ...item, ...patch, ...progress, title: patch.title?.trim() ?? item.title, owner: patch.owner?.trim() || item.owner };
    setObjectives((old) => old.map((objective) => objective.id === id ? updated : objective));
    sync("Pasada de turno Acogida", `${item.period} · ${updated.title} · ${updated.completed}/${updated.target}`);
    return true;
  };
  const addPriority = (text: string, horizon: HandoffHorizon) => {
    if (!text.trim()) return false;
    const item = { id: ++sequence.current, text: text.trim(), horizon, done: false };
    setPriorities((old) => [item, ...old]);
    sync("Pasada de turno Acogida", `Nueva prioridad · ${horizon} · ${item.text}`);
    return true;
  };
  const togglePriority = (id: number) => {
    const item = priorities.find((priority) => priority.id === id);
    if (!item) return;
    setPriorities((old) => old.map((priority) => priority.id === id ? { ...priority, done: !priority.done } : priority));
    sync("Pasada de turno Acogida", `${item.done ? "Reabrir" : "Resolver"} prioridad · ${item.text}`);
  };

  return <Context.Provider value={{ sectionStatuses, setSectionStatus, profile, signIn: setProfile, signOut: () => setProfile(null), entries, stage, sync, retry, inventory, movements, recordMovement, visitors, addVisitor, moveVisitor, schedule, saveShift, objectives, addObjective, saveObjective, priorities, addPriority, togglePriority }}>{children}</Context.Provider>;
}

export function useOperations() {
  const context = useContext(Context);
  if (!context) throw new Error("OperationsProvider is required");
  return context;
}
