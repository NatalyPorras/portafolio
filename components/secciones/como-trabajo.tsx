import { useTranslations } from "next-intl";

import { EncabezadoSeccion } from "@/components/encabezado-seccion";

const pasos = ["conversacion", "propuesta", "desarrollo", "entrega"] as const;

export function ComoTrabajo() {
  const t = useTranslations("ComoTrabajo");

  return (
    <section
      id="como-trabajo"
      aria-labelledby="como-trabajo-titulo"
      className="border-y bg-muted/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <EncabezadoSeccion
          id="como-trabajo-titulo"
          titulo={t("titulo")}
          bajada={t("bajada")}
        />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {pasos.map((paso, i) => (
            <li key={paso} className="relative border-t-2 border-primary pt-5">
              <span
                aria-hidden="true"
                className="font-heading text-4xl font-bold text-primary/70"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">
                {t(`pasos.${paso}.titulo`)}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {t(`pasos.${paso}.descripcion`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
