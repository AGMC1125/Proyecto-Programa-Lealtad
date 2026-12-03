import { Insignia } from "@/components/ui/Insignia";
import { Tabla, Td, Th } from "@/components/ui/Tabla";
import { AccionesUsuario } from "./AccionesUsuario";
import { CambioPasswordUsuario } from "./CambioPasswordUsuario";

export interface UsuarioVista {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
  rol_id: number;
}

interface Props {
  usuarios: UsuarioVista[];
  roles: { id: number; nombre: string }[];
}

export function TablaUsuarios({ usuarios, roles }: Props) {
  return (
    <Tabla>
      <thead>
        <tr>
          <Th>Usuario</Th>
          <Th>Estado</Th>
          <Th>Rol y estado</Th>
          <Th>Contraseña</Th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((u) => (
          <tr key={u.id} className="align-top hover:bg-fondo/60">
            <Td>
              <span className="font-medium">{u.nombre}</span>
              <span className="block text-xs text-texto-suave">{u.correo}</span>
            </Td>
            <Td>
              <Insignia tono={u.activo ? "exito" : "neutro"}>{u.activo ? "Activo" : "Inactivo"}</Insignia>
            </Td>
            <Td>
              <AccionesUsuario usuarioId={u.id} rolId={u.rol_id} activo={u.activo} roles={roles} />
            </Td>
            <Td>
              <CambioPasswordUsuario usuarioId={u.id} />
            </Td>
          </tr>
        ))}
      </tbody>
    </Tabla>
  );
}
