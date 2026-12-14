import { CheckIcon, InfoIcon } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { IconoWhatsApp } from "@/components/iconos-marca";
import { EnlacesProyecto } from "@/components/proyectos/enlaces-proyecto";
import { ListaTecnologias } from "@/components/proyectos/lista-tecnologias";
import {
  MarcoNavegador,
  direccionVisible,
} from "@/components/proyectos/marco-navegador";
import { Button } from "@/components/ui/button";
import { buscarProyecto } from "@/data/projects";
import { enlaceWhatsApp } from "@/lib/whatsapp";

/** Contenido de la página de un proyecto. Lee el slug dentro de <Suspense>. */
export async function CasoProyecto({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proyecto = buscarProyecto(slug);
  if (!proyecto) notFound();

  const t = await getTranslations("Caso");
  const { portada, celular } = proyecto.imagenes;

  return (
    <>
      <article>
        <header className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="font-semibold text-primary">{proyecto.tipo}</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {proyecto.titulo}
              </h1>
              <p className="mt-4 max-w-[60ch] text-lg text-pretty text-muted-foreground">
                {proyecto.resumen}
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <EnlacesProyecto proyecto={proyecto} />
            </div>
          </div>
          {proyecto.aviso && (
            <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
              <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {proyecto.aviso}
            </p>
          )}
          <MarcoNavegador
            direccion={direccionVisible(proyecto.demoUrl)}
            className="mt-8"
          >
            <Image
              src={portada.src}
              alt={portada.alt}
              sizes="(min-width: 1152px) 1088px, 95vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
            />
          </MarcoNavegador>
        </header>

        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2">
          <section aria-labelledby="caso-problema">
            <h2 id="caso-problema" className="text-2xl font-bold sm:text-3xl">
              {t("problema")}
            </h2>
            <p className="mt-4 text-lg text-pretty">{proyecto.problema}</p>
          </section>
          <section aria-labelledby="caso-solucion">
            <h2 id="caso-solucion" className="text-2xl font-bold sm:text-3xl">
              {t("solucion")}
            </h2>
            <p className="mt-4 text-lg text-pretty">{proyecto.solucion}</p>
          </section>
          <section aria-labelledby="caso-funcionalidades">
            <h2
              id="caso-funcionalidades"
              className="text-2xl font-bold sm:text-3xl"
            >
              {t("funcionalidades")}
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {proyecto.funcionalidades.map((funcionalidad) => (
                <li key={funcionalidad} className="flex gap-3">
                  <CheckIcon
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-primary"
                  />
                  {funcionalidad}
                </li>
              ))}
            </ul>
          </section>
          <div className="flex flex-col gap-12">
            {proyecto.resultados && (
              <section aria-labelledby="caso-resultados">
                <h2
                  id="caso-resultados"
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {t("resultados")}
                </h2>
                <dl className="mt-4 grid grid-cols-3 gap-3">
                  {proyecto.resultados.map(({ valor, etiqueta }) => (
                    <div
                      key={etiqueta}
                      className="flex flex-col-reverse justify-end rounded-xl border bg-card p-3 sm:p-4"
                    >
                      <dt className="mt-1 text-xs wrap-break-word hyphens-auto text-muted-foreground sm:text-sm">
                        {etiqueta}
                      </dt>
                      <dd className="font-heading text-4xl font-bold text-primary">
                        {valor}
                      </dd>
                    </div>
                  ))}
                </dl>
                {proyecto.notaResultados && (
                  <p className="mt-3 text-sm text-muted-foreground">
                    {proyecto.notaResultados}
                  </p>
                )}
              </section>
            )}
            <section aria-labelledby="caso-tecnologias">
              <h2
                id="caso-tecnologias"
                className="text-2xl font-bold sm:text-3xl"
              >
                {t("tecnologias")}
              </h2>
              <ListaTecnologias
                tecnologias={proyecto.tecnologias}
                className="mt-4"
              />
            </section>
          </div>
        </div>

        {proyecto.video && (
          <section
            aria-labelledby="caso-video"
            className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20"
          >
            <h2 id="caso-video" className="text-2xl font-bold sm:text-3xl">
              {t("video")}
            </h2>
            <p
              id="caso-video-descripcion"
              className="mt-3 max-w-[65ch] text-pretty text-muted-foreground"
            >
              {proyecto.video.descripcion}
            </p>
            {/* preload="none": el video solo se descarga si alguien le da play. */}
            <video
              controls
              playsInline
              preload="none"
              poster={proyecto.video.portada.src}
              width={proyecto.video.portada.width}
              height={proyecto.video.portada.height}
              aria-describedby="caso-video-descripcion"
              className="mt-6 h-auto w-full rounded-xl border bg-foreground shadow-lg"
            >
              <source src={proyecto.video.src} type="video/mp4" />
            </video>
          </section>
        )}

        {celular.length > 0 && (
          <section
            aria-labelledby="caso-celular"
            className="border-y bg-muted/50"
          >
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <h2 id="caso-celular" className="text-2xl font-bold sm:text-3xl">
                {t("enCelular")}
              </h2>
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8">
                {celular.map((imagen) => (
                  <li
                    key={imagen.alt}
                    className="overflow-hidden rounded-[1.4rem] border-4 border-foreground bg-foreground shadow-lg"
                  >
                    <Image
                      src={imagen.src}
                      alt={imagen.alt}
                      sizes="(min-width: 1152px) 330px, (min-width: 640px) 30vw, 45vw"
                      placeholder="blur"
                      className="rounded-[1.1rem]"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      <section
        aria-labelledby="caso-llamada"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col items-start gap-5 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12">
          <h2 id="caso-llamada" className="text-3xl font-bold sm:text-4xl">
            {t("llamada")}
          </h2>
          <p className="max-w-[55ch] text-lg opacity-90">
            {t("llamadaBajada")}
          </p>
          <Button asChild size="lg" variant="secondary">
            <a
              href={enlaceWhatsApp(t("mensaje", { titulo: proyecto.titulo }))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoWhatsApp />
              {t("escribeme")}
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
