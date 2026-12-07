"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm, type FieldError } from "react-hook-form";

import { atributosCampo, Campo } from "@/components/contacto/campo";
import { IconoWhatsApp } from "@/components/iconos-marca";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  esquemaContacto,
  LIMITES,
  mensajeContacto,
  TIPOS_PROYECTO,
  type Contacto,
  type Formulario,
} from "@/lib/contacto";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import type mensajes from "@/messages/es.json";

const resolver = zodResolver(esquemaContacto);

export function FormularioContacto() {
  const t = useTranslations("Contacto");
  const [enlaceEnviado, setEnlaceEnviado] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Formulario, unknown, Contacto>({
    resolver,
    defaultValues: { nombre: "", negocio: "", tipo: "", mensaje: "" },
  });

  /** El esquema guarda claves de error; aquí se traducen. */
  const error = (campo?: FieldError) =>
    campo?.message
      ? t(`errores.${campo.message as keyof typeof mensajes.Contacto.errores}`)
      : undefined;

  const errorNombre = error(errors.nombre);
  const errorNegocio = error(errors.negocio);
  const errorTipo = error(errors.tipo);
  const errorMensaje = error(errors.mensaje);

  function enviar(contacto: Contacto) {
    const enlace = enlaceWhatsApp(
      mensajeContacto(contacto, {
        saludo: (nombre) => t("mensajeWhatsApp.saludo", { nombre }),
        saludoNegocio: (nombre, negocio) =>
          t("mensajeWhatsApp.saludoNegocio", { nombre, negocio }),
        necesito: (tipo) =>
          t("mensajeWhatsApp.necesito", {
            tipo: t(`formulario.tipos.${tipo}`),
          }),
      }),
    );
    setEnlaceEnviado(enlace);
    const ventana = window.open(enlace, "_blank");
    if (ventana) ventana.opener = null;
    // Si el navegador bloquea la ventana nueva, se abre en esta misma.
    else window.location.assign(enlace);
  }

  const opcional = (
    <span className="font-normal text-muted-foreground">
      {t("formulario.opcional")}
    </span>
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit(enviar)}
      onChange={() => setEnlaceEnviado(null)}
      aria-label={t("formulario.etiqueta")}
      className="grid gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      <Campo id="nombre" etiqueta={t("formulario.nombre")} error={errorNombre}>
        <Input
          {...atributosCampo("nombre", { error: errorNombre })}
          autoComplete="name"
          maxLength={LIMITES.nombre}
          {...register("nombre")}
        />
      </Campo>
      <Campo
        id="negocio"
        etiqueta={
          <>
            {t("formulario.negocio")} {opcional}
          </>
        }
        error={errorNegocio}
      >
        <Input
          {...atributosCampo("negocio", { error: errorNegocio })}
          autoComplete="organization"
          maxLength={LIMITES.negocio}
          {...register("negocio")}
        />
      </Campo>
      <div className="sm:col-span-2">
        <Campo id="tipo" etiqueta={t("formulario.tipo")} error={errorTipo}>
          <NativeSelect
            className="w-full"
            {...atributosCampo("tipo", { error: errorTipo })}
            {...register("tipo")}
          >
            <NativeSelectOption value="">
              {t("formulario.tipoElige")}
            </NativeSelectOption>
            {TIPOS_PROYECTO.map((tipo) => (
              <NativeSelectOption key={tipo} value={tipo}>
                {t(`formulario.tipos.${tipo}`)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Campo>
      </div>
      <div className="sm:col-span-2">
        <Campo
          id="mensaje"
          etiqueta={t("formulario.mensaje")}
          ayuda={t("formulario.mensajeAyuda")}
          error={errorMensaje}
        >
          <Textarea
            {...atributosCampo("mensaje", { error: errorMensaje, ayuda: true })}
            rows={5}
            maxLength={LIMITES.mensaje}
            {...register("mensaje")}
          />
        </Campo>
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:items-start">
        <Button type="submit" size="lg">
          <IconoWhatsApp />
          {t("formulario.enviar")}
        </Button>
        <p role="status" className="empty:hidden">
          {enlaceEnviado && (
            <>
              <strong>{t("formulario.faltaPaso")}</strong>{" "}
              {t("formulario.envialo")} {t("formulario.noSeAbrio")}{" "}
              <a
                href={enlaceEnviado}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                {t("formulario.abrirAqui")}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
