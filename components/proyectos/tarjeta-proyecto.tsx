import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { EnlacesProyecto } from "@/components/proyectos/enlaces-proyecto";
import { ListaTecnologias } from "@/components/proyectos/lista-tecnologias";
import {
  MarcoNavegador,
  direccionVisible,
} from "@/components/proyectos/marco-navegador";
import type { Proyecto } from "@/data/projects";
import { cn } from "@/lib/utils";

type Props = {
  proyecto: Proyecto;
  /** La tarjeta ancha pone la captura al lado del texto en pantallas grandes. */
  ancha?: boolean;
};

export function TarjetaProyecto({ proyecto, ancha = false }: Props) {
  const t = useTranslations("Proyectos");
  const enlaceCaso = `/proyectos/${proyecto.slug}`;

  return (
    <article
      aria-labelledby={`proyecto-${proyecto.slug}`}
      className={cn(
        "grid content-start gap-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-7",
        ancha && "lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10",
      )}
    >
      <Link
        href={enlaceCaso}
        tabIndex={-1}
        aria-hidden="true"
        className="block transition-transform hover:-translate-y-1"
      >
        <MarcoNavegador
          direccion={direccionVisible(proyecto.demoUrl)}
          className="shadow-lg"
        >
          <Image
            src={proyecto.imagenes.portada.src}
            alt=""
            sizes={
              ancha
                ? "(min-width: 1024px) 560px, 90vw"
                : "(min-width: 768px) 45vw, 90vw"
            }
            placeholder="blur"
          />
        </MarcoNavegador>
      </Link>
      <div className="flex flex-col items-start gap-4">
        <p className="text-sm font-semibold text-primary">{proyecto.tipo}</p>
        <h3
          id={`proyecto-${proyecto.slug}`}
          className="-mt-2 text-2xl font-bold sm:text-3xl"
        >
          <Link href={enlaceCaso} className="hover:underline">
            {proyecto.titulo}
          </Link>
        </h3>
        <p className="text-muted-foreground">{proyecto.resumen}</p>
        <div>
          <h4 className="text-sm font-semibold">{t("problema")}</h4>
          <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">
            {proyecto.problema}
          </p>
        </div>
        <ListaTecnologias tecnologias={proyecto.tecnologias} />
        <Link
          href={enlaceCaso}
          aria-label={t("verCasoDe", { titulo: proyecto.titulo })}
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("verCaso")}
          <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
        <EnlacesProyecto proyecto={proyecto} />
      </div>
    </article>
  );
}
