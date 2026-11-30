// Datos de ejemplo hasta conectar Lovable Cloud y Google Workspace.
export type Status = "ok" | "warn" | "crit" | "info";

export const kpis = [
  { label: "Enrolamientos activos", value: "48", delta: "+12%", status: "ok" as Status },
  { label: "Viajes hoy", value: "17", delta: "4 pendientes", status: "info" as Status },
  { label: "Insumos bajo stock", value: "6", delta: "requiere acción", status: "warn" as Status },
  { label: "Incidentes abiertos", value: "2", delta: "1 crítico", status: "crit" as Status },
];

export const weekly = [
  { d: "Lun", viajes: 14, consumo: 120 }, { d: "Mar", viajes: 18, consumo: 140 },
  { d: "Mié", viajes: 12, consumo: 98 }, { d: "Jue", viajes: 21, consumo: 165 },
  { d: "Vie", viajes: 19, consumo: 150 }, { d: "Sáb", viajes: 8, consumo: 60 },
];

export const activity = [
  { who: "María López", what: "actualizó el reglamento de seguridad v3.2", when: "hace 5 min" },
  { who: "Jorge Díaz", what: "registró salida de 40 chalecos reflectantes", when: "hace 22 min" },
  { who: "Ana Ruiz", what: "aprobó la orden de compra OC-1042", when: "hace 1 h" },
  { who: "Carlos Peña", what: "movió a Lucía Gómez a 'Documentación'", when: "hace 2 h" },
];

export const alerts = [
  { text: "Guantes talla M por debajo del mínimo (12/50)", status: "warn" as Status },
  { text: "Incidente en muelle 3 sin cierre hace 48 h", status: "crit" as Status },
  { text: "Capacitación de autoelevadores mañana 09:00", status: "info" as Status },
];

export const documents = [
  { name: "Reglamento interno de almacén", cat: "Juegos y reglamentos", version: "v3.2", updated: "24 nov 2026", owner: "María López", source: "Docs" },
  { name: "Procedimiento de acogida", cat: "Acogida", version: "v1.8", updated: "20 nov 2026", owner: "Ana Ruiz", source: "Docs" },
  { name: "Inventario de insumos", cat: "Insumos", version: "v12", updated: "24 nov 2026", owner: "Jorge Díaz", source: "Sheets" },
  { name: "Plan de permanencias Q4", cat: "Permanentes", version: "v2.0", updated: "15 nov 2026", owner: "Carlos Peña", source: "Sheets" },
  { name: "Presentación de inducción", cat: "Acogida", version: "v4.1", updated: "10 nov 2026", owner: "Ana Ruiz", source: "Slides" },
  { name: "Protocolo de emergencias", cat: "Juegos y reglamentos", version: "v2.5", updated: "02 nov 2026", owner: "María López", source: "Drive" },
];

export const supplies = [
  { item: "Guantes anticorte M", stock: 12, min: 50, week: 38, month: 160 },
  { item: "Chalecos reflectantes", stock: 84, min: 40, week: 40, month: 120 },
  { item: "Cascos de seguridad", stock: 31, min: 20, week: 6, month: 22 },
  { item: "Film stretch", stock: 9, min: 25, week: 18, month: 70 },
  { item: "Etiquetas térmicas", stock: 420, min: 200, week: 150, month: 610 },
];

export const trips = [
  { id: "T-301", vehicle: "Sprinter AB123CD", driver: "Luis Romero", route: "Planta → CD Norte", time: "08:30", status: "Realizado" },
  { id: "T-302", vehicle: "Iveco AC456EF", driver: "Pablo Sosa", route: "CD Norte → Tienda Palermo", time: "10:00", status: "En ruta" },
  { id: "T-303", vehicle: "Sprinter AB123CD", driver: "Luis Romero", route: "Tienda Palermo → Planta", time: "13:30", status: "Pendiente" },
  { id: "T-304", vehicle: "Fiorino AD789GH", driver: "Sergio Paz", route: "Planta → Tienda Belgrano", time: "15:00", status: "Alerta" },
];

export const enrollColumns = ["Registro", "Documentación", "Inducción", "Activo"] as const;
export const enrollments = [
  { name: "Lucía Gómez", col: "Documentación", docs: "3/5" },
  { name: "Tomás Herrera", col: "Registro", docs: "0/5" },
  { name: "Valentina Ríos", col: "Inducción", docs: "5/5" },
  { name: "Martín Vega", col: "Registro", docs: "1/5" },
  { name: "Sofía Castro", col: "Activo", docs: "5/5" },
  { name: "Diego Molina", col: "Documentación", docs: "2/5" },
];

export const incidents = [
  { id: "INC-88", type: "Incidente", text: "Caída de pallet en muelle 3", status: "crit" as Status, date: "23 nov" },
  { id: "OBS-41", type: "Observación", text: "Pasillo 7 con señalización desgastada", status: "warn" as Status, date: "22 nov" },
  { id: "AUD-12", type: "Auditoría", text: "Auditoría EPP mensual — 96% cumplimiento", status: "ok" as Status, date: "20 nov" },
  { id: "REP-19", type: "Reporte", text: "Simulacro de evacuación completado", status: "info" as Status, date: "18 nov" },
];

export const events = [
  { day: 25, title: "Reunión equipo Acogida", time: "09:00", kind: "Reunión", team: true },
  { day: 26, title: "Capacitación autoelevadores", time: "09:00", kind: "Capacitación", team: true },
  { day: 26, title: "Revisión de inventario", time: "14:00", kind: "Individual", team: false },
  { day: 28, title: "Auditoría de seguridad", time: "10:00", kind: "Evento", team: true },
  { day: 2, title: "Inducción nuevos ingresos", time: "08:00", kind: "Capacitación", team: true },
];

export const taskStatuses = ["Pendiente", "En proceso", "Completada", "Bloqueada"] as const;
export type TaskStatus = (typeof taskStatuses)[number];
export const tasks: { title: string; owner: string; due: string; status: TaskStatus }[] = [
  { title: "Actualizar plan de permanencias", owner: "Carlos Peña", due: "27 nov", status: "En proceso" },
  { title: "Cargar documentación de Lucía Gómez", owner: "Ana Ruiz", due: "26 nov", status: "Pendiente" },
  { title: "Solicitar reposición de guantes", owner: "Jorge Díaz", due: "25 nov", status: "Completada" },
  { title: "Cerrar incidente INC-88", owner: "María López", due: "25 nov", status: "Bloqueada" },
  { title: "Programar rutas de diciembre", owner: "Pablo Sosa", due: "30 nov", status: "Pendiente" },
];

export const shifts = [
  { name: "Ana Ruiz", days: ["M", "M", "M", "T", "T", "—", "—"], attendance: "100%" },
  { name: "Jorge Díaz", days: ["T", "T", "M", "M", "M", "M", "—"], attendance: "96%" },
  { name: "María López", days: ["M", "M", "M", "M", "M", "—", "—"], attendance: "100%" },
  { name: "Carlos Peña", days: ["N", "N", "N", "—", "—", "N", "N"], attendance: "92%" },
];

export const orders = [
  { id: "OC-1042", item: "Guantes anticorte x200", amount: "$ 480.000", requester: "Jorge Díaz", status: "Aprobada" },
  { id: "OC-1043", item: "Film stretch x50", amount: "$ 215.000", requester: "Ana Ruiz", status: "Pendiente" },
  { id: "OC-1044", item: "Repuestos Sprinter", amount: "$ 890.000", requester: "Pablo Sosa", status: "En revisión" },
  { id: "OC-1039", item: "Cascos x30", amount: "$ 310.000", requester: "María López", status: "Rechazada" },
];

export type ObjectivePeriod = "Día" | "Semana";
export type TeamObjective = {
  id: number;
  title: string;
  owner: string;
  target: number;
  completed: number;
  period: ObjectivePeriod;
  date: string;
};
export const teamObjectives: TeamObjective[] = [
  { id: 1, title: "Inducciones completadas", owner: "Ana Ruiz", target: 4, completed: 3, period: "Día", date: "2026-11-30" },
  { id: 2, title: "Enrolamientos validados", owner: "Carlos Peña", target: 8, completed: 6, period: "Día", date: "2026-11-30" },
  { id: 3, title: "Coberturas de turno confirmadas", owner: "María López", target: 6, completed: 6, period: "Día", date: "2026-11-30" },
  { id: 4, title: "Enrolamientos cerrados", owner: "Equipo Acogida", target: 24, completed: 18, period: "Semana", date: "2026-11-30" },
  { id: 5, title: "Inducciones realizadas", owner: "Equipo Acogida", target: 12, completed: 10, period: "Semana", date: "2026-11-30" },
  { id: 6, title: "Pendientes críticos resueltos", owner: "María López", target: 5, completed: 4, period: "Semana", date: "2026-11-30" },
];

export type HandoffHorizon = "Próximo turno" | "Próximo día" | "Próxima semana";
export type HandoffPriority = { id: number; text: string; horizon: HandoffHorizon; done: boolean };
export const handoffPriorities: HandoffPriority[] = [
  { id: 1, text: "Confirmar documentación pendiente de Diego Molina", horizon: "Próximo turno", done: false },
  { id: 2, text: "Reponer guantes anticorte talla M", horizon: "Próximo día", done: false },
  { id: 3, text: "Preparar inducción de nuevos ingresos", horizon: "Próxima semana", done: false },
];
