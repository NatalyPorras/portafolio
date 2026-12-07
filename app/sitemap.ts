import type { MetadataRoute } from "next";

import { proyectos } from "@/data/projects";
import { URL_SITIO } from "@/lib/sitio";

/** Inicio y una página por proyecto; se actualiza solo al sumar proyectos. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", URL_SITIO).href, priority: 1 },
    ...proyectos.map(({ slug }) => ({
      url: new URL(`/proyectos/${slug}`, URL_SITIO).href,
      priority: 0.8,
    })),
  ];
}
