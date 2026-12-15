import assert from "node:assert/strict";
import { test } from "node:test";

import mensajes from "../messages/es.json" with { type: "json" };
import { enlaceWhatsApp } from "./whatsapp.ts";
import {
  esquemaContacto,
  limpiar,
  mensajeContacto,
  type TextosMensaje,
} from "./contacto.ts";

const valido = {
  nombre: "  Rosa   Huamán ",
  negocio: "Panadería  La Espiga",
  tipo: "web",
  mensaje: "Quiero una web con mi catálogo\n\n\n\ny pedidos por WhatsApp.",
};

/** Claves de error por campo; vacío si todo está bien. */
function errores(cambios: Partial<Record<keyof typeof valido, string>>) {
  const resultado = esquemaContacto.safeParse({ ...valido, ...cambios });
  if (resultado.success) return {};
  return Object.fromEntries(
    resultado.error.issues.map((i) => [String(i.path[0]), i.message]),
  );
}

// Los mismos textos que usa la página, para probar el mensaje real.
const { mensajeWhatsApp, formulario } = mensajes.Contacto;
const textos: TextosMensaje = {
  saludo: (nombre) => mensajeWhatsApp.saludo.replace("{nombre}", nombre),
  saludoNegocio: (nombre, negocio) =>
    mensajeWhatsApp.saludoNegocio
      .replace("{nombre}", nombre)
      .replace("{negocio}", negocio),
  necesito: (tipo) =>
    mensajeWhatsApp.necesito.replace("{tipo}", formulario.tipos[tipo]),
};

test("limpiar quita espacios de más y deja como máximo una línea en blanco", () => {
  assert.equal(
    limpiar("  hola   mundo \n\n\n\n adiós "),
    "hola mundo\n\nadiós",
  );
});

test("un formulario completo es válido y queda limpio", () => {
  const resultado = esquemaContacto.parse(valido);
  assert.equal(resultado.nombre, "Rosa Huamán");
  assert.equal(resultado.negocio, "Panadería La Espiga");
  assert.equal(
    resultado.mensaje,
    "Quiero una web con mi catálogo\n\ny pedidos por WhatsApp.",
  );
});

test("el negocio es opcional", () => {
  assert.deepEqual(errores({ negocio: "   " }), {});
});

test("cada campo avisa con su propia clave de error", () => {
  assert.deepEqual(errores({ nombre: " " }), { nombre: "nombreCorto" });
  assert.deepEqual(errores({ nombre: "a".repeat(81) }), {
    nombre: "nombreLargo",
  });
  assert.deepEqual(errores({ negocio: "b".repeat(81) }), {
    negocio: "negocioLargo",
  });
  assert.deepEqual(errores({ tipo: "" }), { tipo: "tipoVacio" });
  assert.deepEqual(errores({ tipo: "app" }), { tipo: "tipoVacio" });
  assert.deepEqual(errores({ mensaje: "Hola" }), { mensaje: "mensajeCorto" });
  assert.deepEqual(errores({ mensaje: "c".repeat(1001) }), {
    mensaje: "mensajeLargo",
  });
});

test("las claves de error existen en los textos de la página", () => {
  const claves = Object.keys(mensajes.Contacto.errores);
  for (const clave of [
    "nombreCorto",
    "nombreLargo",
    "negocioLargo",
    "tipoVacio",
    "mensajeCorto",
    "mensajeLargo",
  ]) {
    assert.ok(claves.includes(clave), `falta Contacto.errores.${clave}`);
  }
});

test("el mensaje incluye nombre, negocio, lo que necesita y el texto", () => {
  const contacto = esquemaContacto.parse(valido);
  assert.equal(
    mensajeContacto(contacto, textos),
    "Hola, Mijhali. Soy Rosa Huamán, de Panadería La Espiga.\n" +
      "Necesito: Una web para mi negocio.\n\n" +
      "Quiero una web con mi catálogo\n\ny pedidos por WhatsApp.",
  );
});

test("sin negocio, el saludo solo lleva el nombre", () => {
  const contacto = esquemaContacto.parse({
    ...valido,
    negocio: "",
    tipo: "sistema",
  });
  assert.match(
    mensajeContacto(contacto, textos),
    /^Hola, Mijhali\. Soy Rosa Huamán\.\nNecesito: Un sistema a medida\./,
  );
});

test("el enlace de WhatsApp lleva el número y el mensaje codificado", () => {
  const enlace = enlaceWhatsApp("Hola & adiós\nnueva línea");
  assert.equal(
    enlace,
    "https://wa.me/51953263944?text=Hola%20%26%20adi%C3%B3s%0Anueva%20l%C3%ADnea",
  );
});
