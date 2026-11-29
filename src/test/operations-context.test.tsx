import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OperationsProvider, useOperations } from "@/components/app/OperationsContext";

afterEach(() => vi.useRealTimers());

describe("Estado compartido de la maqueta", () => {
  it("comparte el movimiento, su impacto y el usuario con el historial", () => {
    const { result } = renderHook(useOperations, { wrapper: OperationsProvider });
    act(() => result.current.signIn({ name: "Andrea Pérez", role: "Operador" }));
    act(() => expect(result.current.recordMovement("Guantes anticorte M", 5, "Salida", "Entrega demo")).toBe(true));
    expect(result.current.inventory.find((item) => item.item === "Guantes anticorte M")?.stock).toBe(7);
    expect(result.current.movements[0]).toMatchObject({ before: 12, after: 7, quantity: 5, user: "Andrea Pérez" });
    act(() => expect(result.current.recordMovement("Guantes anticorte M", 8, "Salida", "")).toBe(false));
    expect(result.current.movements).toHaveLength(1);
  });
  it("comparte turnos por fecha y conserva la trazabilidad", () => {
    const { result } = renderHook(useOperations, { wrapper: OperationsProvider });
    act(() => result.current.saveShift("Ana Ruiz", "2026-11-27", "N"));
    expect(result.current.schedule["Ana Ruiz"]?.["2026-11-27"]).toBe("N");
    expect(result.current.schedule["Ana Ruiz"]?.["2026-12-04"]).toBeUndefined();
    expect(result.current.entries[0]?.document).toBe("Planning Permanencias V2.1");
  });
  it("completa la simulación de error y permite reintentar sin escrituras externas", () => {
    vi.useFakeTimers();
    const { result } = renderHook(useOperations, { wrapper: OperationsProvider });
    act(() => result.current.sync("Slides", "Actualizar", true));
    expect(result.current.entries[0]?.state).toBe("pending");
    act(() => vi.advanceTimersByTime(2100));
    expect(result.current.entries[0]?.state).toBe("error");
    const id = result.current.entries[0]?.id;
    if (id === undefined) throw new Error("Falta el registro de sincronización");
    act(() => result.current.retry(id));
    act(() => vi.advanceTimersByTime(2100));
    expect(result.current.entries[0]?.state).toBe("ok");
  });
});