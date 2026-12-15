import { describe, expect, it } from "vitest";
import { validateContact, validateEmail } from "../../app/lib/contact-schema.js";
import { microcopy } from "../../app/content/microcopy";
import { LINEA_SLUGS } from "../../app/content/types";

const base = {
  nombre: "Ana Pérez",
  correo: "ana@empresa.co",
  telefono: "+57 318 363 7106",
  autorizaDatos: true,
};

describe("validateContact", () => {
  it("acepta una solicitud mínima y recorta los espacios", () => {
    const r = validateContact({ ...base, nombre: "  Ana Pérez  ", correo: " ana@empresa.co " });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.nombre).toBe("Ana Pérez");
      expect(r.data.correo).toBe("ana@empresa.co");
    }
  });

  it("sin autorizaDatos da el error autorizaDatos con el texto de microcopy", () => {
    for (const v of [false, undefined, "true", 1]) {
      const r = validateContact({ ...base, autorizaDatos: v });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.errors.autorizaDatos).toBe(microcopy.formulario.errores.autorizaDatos);
    }
  });

  it('correo "ana@" da error', () => {
    const r = validateContact({ ...base, correo: "ana@" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.correo).toBe(microcopy.formulario.errores.correoInvalido);
  });

  it("correo vacío da el error de vacío", () => {
    const r = validateContact({ ...base, correo: "  " });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.correo).toBe(microcopy.formulario.errores.correoVacio);
  });

  it("acepta teléfono internacional y rechaza texto", () => {
    expect(validateContact({ ...base, telefono: "+57 318 363 7106" }).ok).toBe(true);
    expect(validateContact({ ...base, telefono: "(305) 264 3417" }).ok).toBe(true);
    expect(validateContact({ ...base, telefono: "(+57-2)441 6153" }).ok).toBe(true);
    const r = validateContact({ ...base, telefono: "abc" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.telefono).toBe(microcopy.formulario.errores.telefonoInvalido);
  });

  it("teléfono vacío o con muy pocos dígitos da error", () => {
    const vacio = validateContact({ ...base, telefono: "" });
    expect(!vacio.ok && vacio.errors.telefono).toBe(microcopy.formulario.errores.telefonoVacio);
    expect(validateContact({ ...base, telefono: "+++ 12" }).ok).toBe(false);
  });

  it("nombre solo con espacios da error", () => {
    const r = validateContact({ ...base, nombre: "   " });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.nombre).toBe(microcopy.formulario.errores.nombre);
  });

  it("línea fuera de los 8 slugs da error; las 8 y la vacía valen", () => {
    const r = validateContact({ ...base, linea: "otra-cosa" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.linea).toBe(microcopy.formulario.errores.linea);
    for (const slug of LINEA_SLUGS) expect(validateContact({ ...base, linea: slug }).ok).toBe(true);
    const vacia = validateContact({ ...base, linea: "" });
    expect(vacia.ok).toBe(true);
    if (vacia.ok) expect(vacia.data.linea).toBeUndefined();
  });

  it("mensaje de más de 5000 caracteres da error; 5000 vale", () => {
    const largo = validateContact({ ...base, mensaje: "a".repeat(5001) });
    expect(largo.ok).toBe(false);
    if (!largo.ok) expect(largo.errors.mensaje).toBe(microcopy.formulario.errores.mensajeLargo(5000));
    expect(validateContact({ ...base, mensaje: "a".repeat(5000) }).ok).toBe(true);
  });

  it("devuelve todos los errores a la vez", () => {
    const r = validateContact({});
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["autorizaDatos", "correo", "nombre", "telefono"]);
  });

  it("rechaza entradas que no son objeto", () => {
    for (const v of [null, undefined, "x", 3, []]) expect(validateContact(v).ok).toBe(false);
  });

  it("ignora campos desconocidos y conserva website para el campo trampa", () => {
    const r = validateContact({ ...base, extra: "x", website: "" });
    expect(r.ok).toBe(true);
    if (r.ok) expect("extra" in r.data).toBe(false);
  });
});

describe("validateEmail", () => {
  it("valida formato básico", () => {
    expect(validateEmail("a@b.co")).toBe(true);
    expect(validateEmail("a@b")).toBe(false);
    expect(validateEmail("a b@c.co")).toBe(false);
    expect(validateEmail("a@b.co\nBcc: x@y.co")).toBe(false);
  });
});
