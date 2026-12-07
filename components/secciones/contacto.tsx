import { MailIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { FormularioContacto } from "@/components/contacto/formulario-contacto";
import {
  IconoGitHub,
  IconoLinkedIn,
  IconoWhatsApp,
} from "@/components/iconos-marca";
import { Button } from "@/components/ui/button";
import { perfil } from "@/data/perfil";
import { enlaceWhatsApp } from "@/lib/whatsapp";

/** Muestra el número como se escribe en Perú: +51 953 263 944. */
function numeroVisible(numero: string) {
  return `+${numero.slice(0, 2)} ${numero.slice(2).replace(/(\d{3})(?=\d)/g, "$1 ")}`;
}

export function Contacto() {
  const t = useTranslations("Contacto");

  const redes = [
    { href: perfil.github, nombre: "GitHub", Icono: IconoGitHub },
    { href: perfil.linkedin, nombre: "LinkedIn", Icono: IconoLinkedIn },
  ].filter(({ href }) => href);

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid gap-10 overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-12 lg:p-12">
        <div className="flex flex-col items-start gap-6">
          <h2
            id="contacto-titulo"
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {t("titulo")}
          </h2>
          <p className="max-w-[45ch] text-lg opacity-90">{t("bajada")}</p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            <a
              href={enlaceWhatsApp(t("mensajeInicial"))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoWhatsApp />
              {t("whatsapp")}
              <span className="sr-only">{t("nuevaPestana")}</span>
            </a>
          </Button>
          <dl className="flex flex-col gap-4">
            <div>
              <dt className="text-sm font-semibold opacity-80">WhatsApp</dt>
              <dd>
                <a
                  href={enlaceWhatsApp(t("mensajeInicial"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-lg font-semibold underline-offset-4 hover:underline"
                >
                  {numeroVisible(perfil.whatsapp)}
                  <span className="sr-only">{t("nuevaPestana")}</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold opacity-80">
                {t("correo")}
              </dt>
              <dd>
                <a
                  href={`mailto:${perfil.correo}`}
                  className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold break-all underline-offset-4 hover:underline"
                >
                  <MailIcon aria-hidden="true" className="size-5 shrink-0" />
                  {perfil.correo}
                </a>
              </dd>
            </div>
            {redes.length > 0 && (
              <div>
                <dt className="text-sm font-semibold opacity-80">
                  {t("redes")}
                </dt>
                <dd className="flex flex-wrap gap-x-5">
                  {redes.map(({ href, nombre, Icono }) => (
                    <a
                      key={nombre}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold underline-offset-4 hover:underline"
                    >
                      <Icono className="size-5" />
                      {nombre}
                      <span className="sr-only">{t("nuevaPestana")}</span>
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="rounded-2xl bg-card p-5 text-card-foreground shadow-xl sm:p-8">
          <h3 className="text-2xl font-bold">{t("formulario.titulo")}</h3>
          <p className="mt-2 mb-6 text-muted-foreground">
            {t("formulario.ayuda")}
          </p>
          <FormularioContacto />
        </div>
      </div>
    </section>
  );
}
