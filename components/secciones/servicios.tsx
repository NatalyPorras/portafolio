import {
  CheckIcon,
  LayoutDashboardIcon,
  StoreIcon,
  WrenchIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { EncabezadoSeccion } from "@/components/encabezado-seccion";

const servicios = [
  { clave: "webs", Icono: StoreIcon },
  { clave: "sistemas", Icono: LayoutDashboardIcon },
  { clave: "mantenimiento", Icono: WrenchIcon },
] as const;

export function Servicios() {
  const t = useTranslations("Servicios");

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="border-y bg-muted/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <EncabezadoSeccion
          id="servicios-titulo"
          titulo={t("titulo")}
          bajada={t("bajada")}
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {servicios.map(({ clave, Icono }) => (
            <li
              key={clave}
              className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm sm:p-7"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                <Icono aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">
                {t(`${clave}.titulo`)}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {t(`${clave}.descripcion`)}
              </p>
              <ul className="mt-5 flex flex-col gap-2 border-t pt-5 text-sm">
                {(t.raw(`${clave}.puntos`) as string[]).map((punto) => (
                  <li key={punto} className="flex gap-2">
                    <CheckIcon
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    {punto}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
