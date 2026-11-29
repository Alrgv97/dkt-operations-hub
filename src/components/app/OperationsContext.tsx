import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { supplies, enrollments } from "@/lib/data";
import { getStockAfterMovement, type PlanningSchedule } from "@/lib/operations";

type Profile = { name: string; role: string };
export type SyncEntry = { id: number; document: string; action: string; user: string; date: string; stage: string; state: "pending" | "ok" | "error" };
export type InventoryItem = (typeof supplies)[number] & { category: string; location: string };
export type Movement = { id: number; item: string; direction: "Entrada" | "Salida"; quantity: number; before: number; after: number; user: string; date: string; location: string; note: string };
type Operations = { profile: Profile | null; signIn: (p: Profile) => void; signOut: () => void; entries: SyncEntry[]; stage: string; sync: (document: string, action: string, error?: boolean) => void; retry: (id: number) => void; inventory: InventoryItem[]; movements: Movement[]; recordMovement: (item: string, quantity: number, direction: "Entrada" | "Salida", note: string) => boolean; visitors: typeof enrollments; addVisitor: (name: string, docs: string) => void; moveVisitor: (name: string, col: string) => void; schedule: PlanningSchedule; saveShift: (name: string, date: string, shift: string) => void };
const Context = createContext<Operations | null>(null);
export function OperationsProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<SyncEntry[]>([]);
  const [stage, setStage] = useState("");
  const [inventory, setInventory] = useState<InventoryItem[]>(supplies.map((item, i) => ({ ...item, category: i < 3 ? "Protección personal" : "Embalaje", location: i < 3 ? "Acogida" : "Bodega" })));
  const [movements, setMovements] = useState<Movement[]>([]);
  const [visitors, setVisitors] = useState(enrollments);
  const [schedule, setSchedule] = useState<PlanningSchedule>({});
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sequence = useRef(0);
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
  return <Context.Provider value={{ profile, signIn: setProfile, signOut: () => setProfile(null), entries, stage, sync, retry, inventory, movements, recordMovement, visitors, addVisitor, moveVisitor, schedule, saveShift }}>{children}</Context.Provider>;
}
export function useOperations() {
  const context = useContext(Context);
  if (!context) throw new Error("OperationsProvider is required");
  return context;
}
