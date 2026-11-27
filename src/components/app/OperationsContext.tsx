import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Profile = { name: string; role: string };
export type SyncEntry = { id: number; document: string; action: string; user: string; date: string; state: "pending" | "ok" | "error" };
type Operations = { profile: Profile | null; signIn: (p: Profile) => void; signOut: () => void; entries: SyncEntry[]; stage: string; sync: (document: string, action: string, error?: boolean) => void; retry: (id: number) => void };
const Context = createContext<Operations | null>(null);
export function OperationsProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<SyncEntry[]>([]);
  const [stage, setStage] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sequence = useRef(0);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const sync = (document: string, action: string, error = false) => {
    const id = ++sequence.current;
    const entry: SyncEntry = { id, document, action, user: profile?.name ?? "Visitante demo", date: new Date().toLocaleString("es-CL"), state: "pending" };
    setEntries((old) => [entry, ...old]);
    setStage("Sincronizando con Google Workspace...");
    ["Validando cambios...", "Actualizando documento oficial...", error ? "Error de sincronización" : "Sincronización completada"].forEach((text, index) => {
      timers.current.push(setTimeout(() => {
        setStage(text);
        if (index === 2) setEntries((old) => old.map((row) => row.id === id ? { ...row, state: error ? "error" : "ok" } : row));
      }, (index + 1) * 700));
    });
  };
  const retry = (id: number) => {
    const row = entries.find((entry) => entry.id === id);
    if (!row) return;
    setEntries((old) => old.filter((entry) => entry.id !== id));
    sync(row.document, row.action);
  };
  return <Context.Provider value={{ profile, signIn: setProfile, signOut: () => setProfile(null), entries, stage, sync, retry }}>{children}</Context.Provider>;
}
export function useOperations() {
  const context = useContext(Context);
  if (!context) throw new Error("OperationsProvider is required");
  return context;
}
