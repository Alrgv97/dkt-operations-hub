import { z } from "zod";

export const planningActions = ["permanencia", "turno", "cobertura", "alertas"] as const;
export function isPlanningActionAllowed(action: string) {
  return planningActions.some((allowed) => allowed === action);
}
export type PlanningSchedule = Record<string, Record<string, string>>;
export function planningDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function getPlanningPeriod(view: string, offset: number) {
  const start = view === "Mes" ? new Date(2026, 10 + offset, 1) : new Date(2026, 10, 23 + offset * 7);
  const count = view === "Mes" ? new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate() : 7;
  return Array.from({ length: count }, (_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
}
export function getPlanningShift(schedule: PlanningSchedule, name: string, date: Date, defaults: string[]) {
  return schedule[name]?.[planningDateKey(date)] ?? defaults[(date.getDay() + 6) % 7] ?? "—";
}
export function meetsEnrollmentLeadTime(visit: string, now = Date.now()) {
  return Number.isFinite(Date.parse(visit)) && Date.parse(visit) - now >= 24 * 60 * 60 * 1000;
}
export function getStockAfterMovement(stock: number, quantity: number, direction: "Entrada" | "Salida") {
  if (!Number.isInteger(quantity) || quantity <= 0) return null;
  const result = stock + (direction === "Entrada" ? quantity : -quantity);
  return result >= 0 ? result : null;
}
export function normalizeObjectiveProgress(target: number, completed: number) {
  if (!Number.isInteger(target) || target <= 0 || !Number.isFinite(completed)) return null;
  return { target, completed: Math.max(0, Math.min(target, Math.round(completed))) };
}
export function getObjectiveCompletion(objectives: { target: number; completed: number }[]) {
  const target = objectives.reduce((sum, item) => sum + item.target, 0);
  const completed = objectives.reduce((sum, item) => sum + item.completed, 0);
  return target > 0 ? Math.round((completed / target) * 100) : 0;
}
export function shiftLocalDate(dateKey: string, days: number) {
  const [year, month, day] = dateKey.split("-").map(Number);
  if (!year || !month || !day) return dateKey;
  const date = new Date(year, month - 1, day + days, 12);
  return planningDateKey(date);
}
export function getWeekStartKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  if (!year || !month || !day) return dateKey;
  const date = new Date(year, month - 1, day, 12);
  return shiftLocalDate(planningDateKey(date), -((date.getDay() + 6) % 7));
}
export function isValidRut(value: string) {
  const clean = value.replace(/[.\s-]/g, "").toUpperCase();
  if (!/^\d{7,8}[0-9K]$/.test(clean)) return false;
  const body = clean.slice(0, -1);
  let sum = 0;
  let factor = 2;
  for (const digit of [...body].reverse()) { sum += Number(digit) * factor; factor = factor === 7 ? 2 : factor + 1; }
  const result = 11 - sum % 11;
  return clean.slice(-1) === (result === 11 ? "0" : result === 10 ? "K" : String(result));
}
export const visitorSchema = z.object({
  name: z.string().trim().min(5, "Ingresá nombre y apellido").max(100).refine((v) => v.split(/\s+/).length >= 2, "Ingresá nombre y apellido"),
  identityType: z.enum(["RUT", "Pasaporte"]),
  identity: z.string().trim().min(5).max(20),
  phone: z.string().regex(/^\+?[0-9\s()-]{8,20}$/, "Teléfono inválido"),
  email: z.email("Correo inválido").max(255),
  access: z.enum(["Peatonal", "Vehicular"]),
  plate: z.string().trim().max(10),
  visit: z.string().min(1, "Seleccioná la fecha de acceso"),
}).superRefine((v, ctx) => {
  if (v.identityType === "RUT" && !isValidRut(v.identity)) ctx.addIssue({ code: "custom", path: ["identity"], message: "RUT inválido: revisá el dígito verificador" });
  if (v.identityType === "Pasaporte" && !/^[a-zA-Z0-9]{5,20}$/.test(v.identity)) ctx.addIssue({ code: "custom", path: ["identity"], message: "Pasaporte inválido" });
  if (v.access === "Vehicular" && !/^[a-zA-Z0-9-]{5,10}$/.test(v.plate)) ctx.addIssue({ code: "custom", path: ["plate"], message: "Ingresá una patente válida" });
});
export const demoAnswers = [
  { keywords: /personal|agregar|eliminar|reordenar|persona/i, question: "¿Puedo agregar una persona en PERSONAL_V21?", answer: "No. La estructura de personas es fija: no se permite agregar, eliminar ni reordenar personas directamente. Solicitá una migración controlada. Sí podés modificar permanencias y asignar turnos.", source: "Planning Permanencias V2.1 · Restricciones", excerpt: "No agregar, eliminar ni reordenar personas directamente." },
  { keywords: /enrol|24|plazo|anticip/i, question: "¿Cuánto tiempo antes debo enviar un enrolamiento?", answer: "La solicitud debe enviarse con un mínimo de 24 horas antes del acceso. Revisá nombre completo, RUT o pasaporte, teléfono, correo, tipo de acceso, patente cuando corresponda y documentación requerida.", source: "Bodenor Flexcenter · Enrolamientos", excerpt: "Advertir cuando no se cumple el plazo mínimo de 24 horas." },
  { keywords: /pendiente|sincron|reflej|cambios/i, question: "¿Qué significa pendiente de sincronización?", answer: "El cambio todavía no está confirmado en el documento oficial. Revisá el panel de sincronización y el archivo fuente. Si aparece un error, revisá el acceso y reintentá; no interpretes un cambio pendiente como confirmado.", source: "Experiencia operacional · Panel de sincronización", excerpt: "Estados: Sincronizado, Pendiente y Error de sincronización." },
  { keywords: /stock|inventario|insumo|salida/i, question: "¿Cómo reviso el impacto de una salida?", answer: "Seleccioná el insumo, la ubicación y la cantidad. Antes de confirmar, revisá el stock resultante y la alerta de mínimo. Una salida no puede dejar el stock negativo.", source: "Experiencia operacional · Entrada y salida de insumos", excerpt: "Previsualización antes de guardar e impacto sobre stock." },
];
export function getDemoAnswer(question: string) {
  const match = demoAnswers.find((item) => item.keywords.test(question));
  return match ? { answer: match.answer, source: match.source, excerpt: match.excerpt } : {
    answer: "No puedo confirmar ese dato: los documentos oficiales todavía no están conectados. Puedo explicar las restricciones del planning, el plazo de enrolamiento, la sincronización y el impacto de una salida de insumos a partir del brief de esta maqueta.",
    source: "Brief de la maqueta · Disponibilidad de fuentes",
    excerpt: "Fuentes oficiales desconectadas. No hay verificación documental ni búsqueda en Google Workspace.",
  };
}