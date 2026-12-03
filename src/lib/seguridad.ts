import bcrypt from "bcryptjs";
import { createHash, randomBytes, randomInt } from "node:crypto";

const COSTO_BCRYPT = 10;
// Sin 0/O ni 1/l/I para que la contraseña temporal sea fácil de dictar.
const ALFABETO_TEMPORAL = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";

export const cifrarPassword = (password: string) => bcrypt.hash(password, COSTO_BCRYPT);
export const verificarPassword = (password: string, hash: string) => bcrypt.compare(password, hash);

export const crearToken = () => randomBytes(32).toString("base64url");

// En la base solo se guarda el hash del token; el token real se muestra una vez.
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export function crearPasswordTemporal(largo = 12): string {
  return Array.from({ length: largo }, () => ALFABETO_TEMPORAL[randomInt(ALFABETO_TEMPORAL.length)]).join("");
}
