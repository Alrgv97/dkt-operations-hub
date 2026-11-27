import { describe, expect, it } from "vitest";
import { isPlanningActionAllowed, meetsEnrollmentLeadTime, visitorSchema } from "@/lib/operations";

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
});