import Link from "next/link";
import { useTranslations } from "next-intl";

import { secciones } from "@/components/enlaces";
import { BotonTema } from "@/components/tema/boton-tema";
import { Button } from "@/components/ui/button";
import { perfil } from "@/data/perfil";
import { cn } from "@/lib/utils";

export function Cabecera() {
  const t = useTranslations("Navegacion");
  // "Contacto" ya tiene su botón "Hablemos".
  const enlaces = secciones.filter(({ clave }) => clave !== "contacto");

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <a
        href="#contenido"
        className="sr-only rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t("saltar")}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 font-heading text-lg font-semibold"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
          >
            {perfil.iniciales}
          </span>
          {/* En el celular solo se ven las iniciales; el nombre sigue siendo el texto del enlace. */}
          <span className="sr-only sm:not-sr-only">{perfil.nombre}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label={t("etiqueta")} className="flex">
            {enlaces.map(({ href, clave }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  // En el celular solo cabe "Proyectos".
                  clave !== "proyectos" && "hidden lg:flex",
                )}
              >
                {t(clave)}
              </Link>
            ))}
          </nav>
          <BotonTema />
          <Button asChild>
            <Link href="/#contacto">{t("hablemos")}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
