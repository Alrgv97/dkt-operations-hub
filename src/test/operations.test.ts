import { describe, expect, it } from "vitest";
import { getStockAfterMovement, getDemoAnswer, getPlanningPeriod, getPlanningShift, planningDateKey, isPlanningActionAllowed, meetsEnrollmentLeadTime, visitorSchema, normalizeObjectiveProgress, getObjectiveCompletion, shiftLocalDate, getWeekStartKey } from "@/lib/operations";

describe("Restricciones operacionales", () => {
  it.each(["agregar", "eliminar", "reordenar"])("no permite %s personas directamente", (action) => expect(isPlanningActionAllowed(action)).toBe(false));
  it.each(["permanencia", "turno", "cobertura", "alertas"])("permite %s", (action) => expect(isPlanningActionAllowed(action)).toBe(true));
  it("requiere al menos 24 horas para un enrolamiento", () => {
    const now = Date.parse("2026-11-27T09:00:00Z");
    expect(meetsEnrollmentLeadTime("2026-11-28T08:59:00Z", now)).toBe(false);
    expect(meetsEnrollmentLeadTime("2026-11-28T09:00:00Z", now)).toBe(true);
  });
  it("valida datos del visitante y patente vehicular", () => {
    const visitor = { name: "Lucía Gómez", identityType: "RUT", identity: "12.345.678-5", phone: "+56912345678", email: "lucia@example.com", access: "Vehicular", plate: "ABCD12", visit: "2026-11-30T09:00" };
    expect(visitorSchema.safeParse(visitor).success).toBe(true);
    expect(visitorSchema.safeParse({ ...visitor, plate: "" }).success).toBe(false);
    expect(visitorSchema.safeParse({ ...visitor, identity: "12.345.678-4" }).success).toBe(false);
  });
  it("una salida no deja el stock negativo", () => {
    expect(getStockAfterMovement(12, 13, "Salida")).toBeNull();
    expect(getStockAfterMovement(12, 12, "Salida")).toBe(0);
    expect(getStockAfterMovement(12, 5, "Entrada")).toBe(17);
  });
  it("rechaza cantidades no positivas o fraccionadas", () => {
    expect(getStockAfterMovement(12, 0, "Entrada")).toBeNull();
    expect(getStockAfterMovement(12, 1.5, "Salida")).toBeNull();
  });
  it("no inventa una respuesta documental desconocida", () => {
    const result = getDemoAnswer("¿Cuál es la velocidad máxima permitida en la bodega?");
    expect(result.source).toBe("Brief de la maqueta · Disponibilidad de fuentes");
  });
  it("mantiene un turno editado en una fecha sin repetirlo en otra semana", () => {
    const schedule = { "Ana Ruiz": { "2026-11-27": "N" } };
    const defaults = ["M", "M", "M", "T", "T", "—", "—"];
    expect(getPlanningShift(schedule, "Ana Ruiz", new Date(2026, 10, 27), defaults)).toBe("N");
    expect(getPlanningShift(schedule, "Ana Ruiz", new Date(2026, 11, 4), defaults)).toBe("T");
    expect(getPlanningShift(schedule, "Jorge Díaz", new Date(2026, 10, 27), defaults)).toBe("T");
  });
  it("navega meses completos con fechas locales y cambio de año", () => {
    expect(getPlanningPeriod("Mes", 1)).toHaveLength(31);
    const first = getPlanningPeriod("Mes", 2)[0];
    if (!first) throw new Error("Falta la primera fecha del período");
    expect(planningDateKey(first)).toBe("2027-01-01");
    expect(getPlanningPeriod("Semana", 0)).toHaveLength(7);
  });
  it("limita el avance entre cero y la meta sin aceptar metas inválidas", () => {
    expect(normalizeObjectiveProgress(4, 9)).toEqual({ target: 4, completed: 4 });
    expect(normalizeObjectiveProgress(4, -1)).toEqual({ target: 4, completed: 0 });
    expect(normalizeObjectiveProgress(0, 0)).toBeNull();
    expect(normalizeObjectiveProgress(2.5, 1)).toBeNull();
  });
  it("calcula el cumplimiento con las metas logradas del equipo", () => {
    expect(getObjectiveCompletion([{ target: 4, completed: 3 }, { target: 8, completed: 6 }])).toBe(75);
    expect(getObjectiveCompletion([])).toBe(0);
  });
  it("navega días y semanas por fecha local sin mezclar períodos", () => {
    expect(shiftLocalDate("2026-11-30", 1)).toBe("2026-12-01");
    expect(shiftLocalDate("2026-11-30", -1)).toBe("2026-11-29");
    expect(getWeekStartKey("2026-11-30")).toBe("2026-11-30");
    expect(getWeekStartKey("2026-11-29")).toBe("2026-11-23");
  });
});