import { useTranslations } from "next-intl";

import { EncabezadoSeccion } from "@/components/encabezado-seccion";
import { TarjetaProyecto } from "@/components/proyectos/tarjeta-proyecto";
import { proyectos } from "@/data/projects";

export function Proyectos() {
  const t = useTranslations("Proyectos");
  const [destacado, ...resto] = proyectos;

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <EncabezadoSeccion
          id="proyectos-titulo"
          titulo={t("titulo")}
          bajada={t("bajada")}
        />
        <div className="mt-10 flex flex-col gap-6">
          {destacado && <TarjetaProyecto proyecto={destacado} ancha />}
          {resto.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {resto.map((proyecto) => (
                <TarjetaProyecto key={proyecto.slug} proyecto={proyecto} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
