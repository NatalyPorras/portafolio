import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { CasoProyecto } from "@/components/proyectos/caso-proyecto";
import { perfil } from "@/data/perfil";
import { buscarProyecto, proyectos } from "@/data/projects";

export function generateStaticParams() {
  return proyectos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = buscarProyecto(slug);
  if (!proyecto) {
    const tNoEncontrada = await getTranslations("NoEncontrada");
    return { title: tNoEncontrada("tituloPestana") };
  }

  const t = await getTranslations("Caso");
  const titulo = `${t("tituloPagina", { titulo: proyecto.titulo, tipo: proyecto.tipo })} | ${perfil.nombre}`;
  const { portada } = proyecto.imagenes;

  return {
    title: titulo,
    description: proyecto.resumen,
    alternates: { canonical: `/proyectos/${slug}` },
    openGraph: {
      title: titulo,
      description: proyecto.resumen,
      type: "article",
      url: `/proyectos/${slug}`,
      images: [
        {
          url: portada.src.src,
          width: portada.src.width,
          height: portada.src.height,
          alt: portada.alt,
        },
      ],
    },
  };
}

/**
 * El enlace de volver es igual para todos los proyectos y se muestra al
 * instante; lo que depende del slug llega dentro de <Suspense>.
 */
export default async function PaginaProyecto({
  params,
}: PageProps<"/proyectos/[slug]">) {
  const t = await getTranslations("Caso");

  return (
    <main className="pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/#proyectos"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
          {t("volver")}
        </Link>
      </div>
      <Suspense fallback={<CasoCargando />}>
        <CasoProyecto params={params} />
      </Suspense>
    </main>
  );
}

/** Misma forma que la cabecera del caso, para que nada salte al cargar. */
function CasoCargando() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-6xl animate-pulse px-5 sm:px-8"
    >
      <div className="mt-6 h-6 w-40 rounded bg-muted" />
      <div className="mt-3 h-12 w-3/4 max-w-xl rounded-lg bg-muted sm:h-16" />
      <div className="mt-5 h-16 w-full max-w-2xl rounded-lg bg-muted" />
      <div className="mt-8 aspect-[16/10.6] w-full rounded-xl bg-muted" />
    </div>
  );
}
