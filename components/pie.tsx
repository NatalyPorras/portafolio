import { MailIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { secciones } from "@/components/enlaces";
import {
  IconoGitHub,
  IconoLinkedIn,
  IconoWhatsApp,
} from "@/components/iconos-marca";
import { perfil } from "@/data/perfil";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export function Pie() {
  const t = useTranslations("Pie");
  const tNav = useTranslations("Navegacion");
  const tContacto = useTranslations("Contacto");

  const contactos = [
    {
      href: enlaceWhatsApp(tContacto("mensajeInicial")),
      nombre: t("whatsapp"),
      Icono: IconoWhatsApp,
    },
    { href: `mailto:${perfil.correo}`, nombre: t("correo"), Icono: MailIcon },
    { href: perfil.github, nombre: t("github"), Icono: IconoGitHub },
    { href: perfil.linkedin, nombre: t("linkedin"), Icono: IconoLinkedIn },
  ].filter(({ href }) => href);

  return (
    <footer className="border-t bg-muted/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-2xl font-semibold">{perfil.nombre}</p>
          <p className="max-w-[40ch] text-muted-foreground">
            {t("frase", { ciudad: perfil.ciudad })}
          </p>
        </div>
        <nav aria-labelledby="pie-secciones">
          <h2
            id="pie-secciones"
            className="mb-2 font-sans text-sm font-semibold tracking-wide text-muted-foreground uppercase"
          >
            {t("secciones")}
          </h2>
          <ul>
            {secciones.map(({ href, clave }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline md:min-h-9"
                >
                  {tNav(clave)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-2 font-sans text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            {t("contacto")}
          </h2>
          <ul>
            {contactos.map(({ href, nombre, Icono }) => (
              <li key={nombre}>
                <a
                  href={href}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="inline-flex min-h-11 items-center gap-2.5 underline-offset-4 hover:underline md:min-h-9"
                >
                  <Icono className="size-4.5" />
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto max-w-6xl border-t px-5 py-6 text-sm text-muted-foreground sm:px-8">
        © {perfil.nombre}. {t("hecho")}
      </p>
    </footer>
  );
}
