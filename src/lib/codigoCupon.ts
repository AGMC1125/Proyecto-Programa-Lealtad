import { randomInt } from "node:crypto";

// Sin 0/O ni 1/I para que el código se pueda dictar sin confusiones.
const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const bloque = () => Array.from({ length: 4 }, () => ALFABETO[randomInt(ALFABETO.length)]).join("");

// Formato LEAL-7Q4K-92XM; la columna codigo es única en la base.
export const crearCodigoCupon = () => `LEAL-${bloque()}-${bloque()}`;
