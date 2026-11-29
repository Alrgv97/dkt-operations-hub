import { useState } from "react";
import { ArrowRight, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Field } from "./operational-ui";
import { useOperations } from "./OperationsContext";

export function Access() {
  const { profile, signIn, signOut } = useOperations();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Administrador Acogida");
  const [error, setError] = useState("");
  return <><Button variant="ghost" aria-label={profile?.name ?? "Iniciar sesión"} title={profile?.name ?? "Iniciar sesión"} className="size-9 shrink-0 p-2 lg:h-9 lg:w-full lg:justify-start" onClick={() => setOpen(true)}><UserRound /><span className="hidden truncate lg:inline">{profile?.name ?? "Iniciar sesión"}</span></Button><Dialog open={open} onOpenChange={setOpen}><DialogContent><div className="flex items-center gap-3"><div className="brand-mark">D</div><div><DialogTitle>Tu equipo. Tu operación.</DialogTitle><DialogDescription>DKT Logistics · Ready to play</DialogDescription></div></div>{profile ? <div className="space-y-5"><div className="border-y py-5"><b className="break-words">{profile.name}</b><p className="text-sm text-muted-foreground">{profile.role}</p><p className="mt-3 text-xs text-primary">Sesión de demostración · sin autenticación real</p></div><Button variant="outline" onClick={() => { signOut(); setOpen(false); }}><LogOut />Cerrar sesión</Button></div> : <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); const result = z.object({ name: z.string().trim().min(3).max(100), email: z.email().max(255) }).safeParse({ name, email }); if (!result.success) { setError("Ingresá tu nombre y un correo válido."); return; } signIn({ name: result.data.name, role }); setOpen(false); setError(""); }}><Field label="Nombre completo"><input className="op-input" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required placeholder="Tu nombre y apellido" /></Field><Field label="Correo corporativo"><input className="op-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={255} required placeholder="nombre@empresa.com" /></Field><Field label="Perfil de demostración"><select className="op-input" value={role} onChange={(e) => setRole(e.target.value)}>{["Administrador Acogida", "Coordinador", "Operador", "Consulta"].map((r) => <option key={r}>{r}</option>)}</select></Field><div className="flex gap-2 bg-muted p-3 text-xs text-muted-foreground"><ShieldCheck className="size-4 shrink-0" />Acceso simulado. No uses contraseñas ni credenciales reales. Los perfiles ilustran la experiencia futura.</div>{error && <p className="text-sm text-destructive" role="alert">{error}</p>}<Button type="submit" className="w-full">Entrar a operaciones<ArrowRight /></Button></form>}</DialogContent></Dialog></>;
}
