import { ComoTrabajo } from "@/components/secciones/como-trabajo";
import { Contacto } from "@/components/secciones/contacto";
import { Inicio } from "@/components/secciones/inicio";
import { Proyectos } from "@/components/secciones/proyectos";
import { Servicios } from "@/components/secciones/servicios";
import { SobreMi } from "@/components/secciones/sobre-mi";
import { useTranslations } from "next-intl";

import { jsonSeguro, personaSchema } from "@/lib/datos-estructurados";

export default function PaginaInicio() {
  const t = useTranslations("Metadatos");

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonSeguro(personaSchema(t("descripcion"))),
        }}
      />
      <Inicio />
      <Servicios />
      <Proyectos />
      <ComoTrabajo />
      <SobreMi />
      <Contacto />
    </main>
  );
}
