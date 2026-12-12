import { microcopy } from "../content/microcopy.js";
import { LINEA_SLUGS, type LineaSlug } from "../content/types.js";

export type ContactInput = {
  nombre: string;
  correo: string;
  telefono: string;
  empresa?: string;
  linea?: LineaSlug;
  mensaje?: string;
  autorizaDatos: boolean;
  /** Campo trampa: debe llegar vacío. */
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;
export type ContactResult = { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors };

export const MENSAJE_MAX = 5000;
const CAMPO_MAX = 200;
const E = microcopy.formulario.errores;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEFONO = /^[0-9+(][0-9+\s().\-]*$/;

export function validateEmail(v: string): boolean {
  return v.length <= 254 && EMAIL.test(v);
}

function validatePhone(v: string): boolean {
  const digitos = v.replace(/\D/g, "").length;
  return v.length <= 30 && TELEFONO.test(v) && digitos >= 7 && digitos <= 15;
}

const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateContact(input: unknown): ContactResult {
  const src = input && typeof input === "object" && !Array.isArray(input) ? (input as Record<string, unknown>) : {};
  const errors: ContactErrors = {};

  const nombre = texto(src.nombre);
  if (!nombre || nombre.length > CAMPO_MAX) errors.nombre = E.nombre;

  const correo = texto(src.correo);
  if (!correo) errors.correo = E.correoVacio;
  else if (!validateEmail(correo)) errors.correo = E.correoInvalido;

  const telefono = texto(src.telefono);
  if (!telefono) errors.telefono = E.telefonoVacio;
  else if (!validatePhone(telefono)) errors.telefono = E.telefonoInvalido;

  const empresa = texto(src.empresa);
  if (empresa.length > CAMPO_MAX) errors.empresa = E.nombre;

  const lineaRaw = texto(src.linea);
  if (lineaRaw && !(LINEA_SLUGS as readonly string[]).includes(lineaRaw)) errors.linea = E.linea;

  const mensaje = typeof src.mensaje === "string" ? src.mensaje.trim() : "";
  if (mensaje.length > MENSAJE_MAX) errors.mensaje = E.mensajeLargo(MENSAJE_MAX);

  if (src.autorizaDatos !== true) errors.autorizaDatos = E.autorizaDatos;

  if (Object.keys(errors).length) return { ok: false, errors };

  const data: ContactInput = { nombre, correo, telefono, autorizaDatos: true };
  if (empresa) data.empresa = empresa;
  if (lineaRaw) data.linea = lineaRaw as LineaSlug;
  if (mensaje) data.mensaje = mensaje;
  if (typeof src.website === "string" && src.website) data.website = src.website;
  return { ok: true, data };
}
