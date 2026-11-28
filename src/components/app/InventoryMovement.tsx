import { useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, ArrowRight, Check, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Field } from "./operational-ui";
import { useOperations } from "./OperationsContext";
import { getStockAfterMovement } from "@/lib/operations";

export function InventoryMovement({ direction, onClose }: { direction: "Entrada" | "Salida"; onClose: () => void }) {
  const { inventory, recordMovement } = useOperations();
  const [itemName, setItemName] = useState(inventory[0]?.item ?? "");
  const [quantity, setQuantity] = useState("1");
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const item = inventory.find((row) => row.item === itemName);
  const after = item ? getStockAfterMovement(item.stock, Number(quantity), direction) : null;
  const below = item && after !== null && after < item.min;
  return <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}><DialogContent><DialogTitle className="flex items-center gap-2">{direction === "Entrada" ? <ArrowDownToLine className="text-primary" /> : <ArrowUpFromLine className="text-primary" />}Registrar {direction.toLowerCase()}</DialogTitle><DialogDescription>Inventario Acogida · Movimiento de demostración</DialogDescription>
    {done ? <><div className="flex items-center gap-3 border-y py-5"><Check className="size-7 text-success" /><div><b>Movimiento registrado en la maqueta</b><p className="mt-1 text-sm text-muted-foreground">El stock y el historial se actualizaron en esta sesión.</p></div></div><Button onClick={onClose}>Volver al inventario</Button></> : <>
      {!preview ? <><Field label="Insumo · búsqueda"><input list="inventory-items" className="op-input" value={itemName} onChange={(e) => setItemName(e.target.value)} /><datalist id="inventory-items">{inventory.map((row) => <option key={row.item} value={row.item} />)}</datalist></Field><div className="grid grid-cols-2 gap-3"><Field label="Ubicación"><input className="op-input" readOnly value={item?.location ?? "Seleccioná un insumo"} /></Field><Field label="Cantidad"><input className="op-input" type="number" min="1" step="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} /></Field></div><Field label="Motivo o referencia"><textarea className="op-input" maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Reposición, entrega a equipo, referencia…" /></Field></> : <div className="space-y-2 border-y py-4 text-sm"><h3 className="font-semibold">Previsualización del movimiento</h3><p>{itemName} · {item?.location}</p><p>{direction} de {quantity} unidades</p><p className="text-muted-foreground">{note || "Sin observaciones"}</p></div>}
      <div className="flex items-center justify-around rounded-lg bg-muted py-4 text-center"><div><div className="text-xs text-muted-foreground">Stock actual</div><b className="font-display text-2xl">{item?.stock ?? "—"}</b></div><ArrowRight className="text-muted-foreground" /><div><div className="text-xs text-muted-foreground">Stock resultante</div><b className="font-display text-2xl">{after ?? "—"}</b></div></div>
      {after === null && <p className="text-sm text-destructive" role="alert">{!item ? "Seleccioná un insumo del inventario." : Number(quantity) > item.stock && direction === "Salida" ? "La salida supera el stock disponible." : "Ingresá una cantidad entera mayor que cero."}</p>}
      {below && <div className="flex gap-2 bg-warning/15 p-3 text-sm"><AlertTriangle className="size-4 shrink-0 text-warning" />Stock resultante bajo el mínimo de {item.min} unidades.</div>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-2">{preview && <Button variant="outline" onClick={() => setPreview(false)}>Editar</Button>}<Button disabled={after === null} onClick={() => { if (!preview) { setPreview(true); return; } if (recordMovement(itemName, Number(quantity), direction, note)) setDone(true); else setError("El stock cambió. Revisá la cantidad antes de confirmar."); }}>{preview ? <><Check />Confirmar movimiento</> : <>Previsualizar<ArrowRight /></>}</Button></div>
    </>}
  </DialogContent></Dialog>;
}
