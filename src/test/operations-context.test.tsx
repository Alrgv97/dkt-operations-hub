import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OperationsProvider, useOperations } from "@/components/app/OperationsContext";

afterEach(() => vi.useRealTimers());

describe("Estado compartido de la maqueta", () => {
  it("cambia manualmente cada sección sin alterar las demás ni sincronizar documentos", () => {
    const { result } = renderHook(useOperations, { wrapper: OperationsProvider });
    act(() => result.current.setSectionStatus("/enrolamientos", "wip"));
    act(() => result.current.setSectionStatus("/transporte", "ready"));
    expect(result.current.sectionStatuses["/enrolamientos"]).toBe("wip");
    expect(result.current.sectionStatuses["/transporte"]).toBe("ready");
    act(() => result.current.setSectionStatus("/enrolamientos", "ready"));
    expect(result.current.sectionStatuses["/enrolamientos"]).toBe("ready");
    expect(result.current.sectionStatuses["/transporte"]).toBe("ready");
    expect(result.current.entries).toHaveLength(0);
  });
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
  it("mantiene los objetivos por fecha y actualiza el avance sin superar la meta", () => {
    const { result } = renderHook(useOperations, { wrapper: OperationsProvider });
    act(() => expect(result.current.saveObjective(1, { completed: 4 })).toBe(true));
    expect(result.current.objectives.find((item) => item.id === 1)?.completed).toBe(4);
    act(() => expect(result.current.saveObjective(1, { completed: 9 })).toBe(true));
    expect(result.current.objectives.find((item) => item.id === 1)?.completed).toBe(4);
    expect(result.current.objectives.find((item) => item.id === 4)?.completed).toBe(18);
    act(() => expect(result.current.addObjective({ title: "Revisión de accesos", owner: "Ana Ruiz", target: 3, completed: 0, period: "Día", date: "2026-12-01" })).toBe(true));
    expect(result.current.objectives.filter((item) => item.date === "2026-12-01")).toHaveLength(1);
    expect(result.current.objectives.filter((item) => item.date === "2026-11-30" && item.period === "Día")).toHaveLength(3);
  });
  it("agrega y resuelve prioridades de la pasada", () => {
    const { result } = renderHook(useOperations, { wrapper: OperationsProvider });
    act(() => expect(result.current.addPriority("Confirmar cobertura nocturna", "Próximo turno")).toBe(true));
    const item = result.current.priorities[0];
    if (!item) throw new Error("Falta la prioridad");
    expect(item).toMatchObject({ text: "Confirmar cobertura nocturna", done: false });
    act(() => result.current.togglePriority(item.id));
    expect(result.current.priorities.find((priority) => priority.id === item.id)?.done).toBe(true);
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