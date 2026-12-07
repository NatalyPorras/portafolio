import Image from "next/image";
import { useTranslations } from "next-intl";

import { EncabezadoSeccion } from "@/components/encabezado-seccion";
import { perfil } from "@/data/perfil";

const parrafos = ["quien", "gusto", "codigo"] as const;

export function SobreMi() {
  const t = useTranslations("SobreMi");
  const datos = { nombre: perfil.nombre, ciudad: perfil.ciudad };

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-titulo"
      className="border-y bg-muted/50"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-72 overflow-hidden rounded-3xl bg-primary">
          {perfil.foto ? (
            <Image
              src={perfil.foto}
              alt={t("foto", datos)}
              fill
              sizes="288px"
              className="object-cover"
            />
          ) : (
            // Mientras no haya foto, se muestran las iniciales.
            <span
              aria-hidden="true"
              className="grid size-full place-items-center font-heading text-8xl font-bold text-primary-foreground"
            >
              {perfil.iniciales}
            </span>
          )}
        </div>
        <div>
          <EncabezadoSeccion id="sobre-mi-titulo" titulo={t("titulo")} />
          <div className="mt-5 flex max-w-[62ch] flex-col gap-4 text-lg text-pretty">
            {parrafos.map((parrafo) => (
              <p key={parrafo}>{t(`parrafos.${parrafo}`, datos)}</p>
            ))}
          </div>
          <h3 className="mt-8 font-sans text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            {t("tecnologias")}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {perfil.tecnologias.map((tecnologia) => (
              <li
                key={tecnologia}
                className="rounded-full border bg-background px-3.5 py-1.5 text-sm font-medium"
              >
                {tecnologia}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
