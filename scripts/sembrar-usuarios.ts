import { obtenerSql } from "@/infrastructure/db/conexion";
import { buscarUsuarioPorCorreo, crearUsuario } from "@/infrastructure/db/repositorios/usuarios";
import { cifrarPassword, crearPasswordTemporal } from "@/lib/seguridad";

// Crea los usuarios de prueba que no existan y muestra sus contraseñas una sola vez. Guárdalas fuera del repo.
const USUARIOS = [
  { nombre: "Administrador Uno", correo: "admin1@lealtad.test", rol: "Administrador" },
  { nombre: "Administrador Dos", correo: "admin2@lealtad.test", rol: "Administrador" },
  { nombre: "Gerente Uno", correo: "gerente1@lealtad.test", rol: "Gerente" },
  { nombre: "Gerente Dos", correo: "gerente2@lealtad.test", rol: "Gerente" },
  { nombre: "Atención Uno", correo: "atencion1@lealtad.test", rol: "Atención a clientes" },
  { nombre: "Atención Dos", correo: "atencion2@lealtad.test", rol: "Atención a clientes" },
];

async function main() {
  const sql = obtenerSql();
  const roles = await sql`select id, nombre from roles`;
  const idDeRol = new Map<string, number>(roles.map((rol) => [rol.nombre, rol.id]));

  for (const usuario of USUARIOS) {
    if (await buscarUsuarioPorCorreo(sql, usuario.correo)) {
      console.log(`${usuario.correo} ya existe, sin cambios`);
      continue;
    }
    const password = crearPasswordTemporal();
    const rolId = idDeRol.get(usuario.rol);
    if (!rolId) throw new Error(`No existe el rol ${usuario.rol}`);
    await crearUsuario(sql, { nombre: usuario.nombre, correo: usuario.correo, passwordHash: await cifrarPassword(password), rolId });
    console.log(`${usuario.rol} | ${usuario.correo} | ${password}`);
  }
  await sql.end();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
