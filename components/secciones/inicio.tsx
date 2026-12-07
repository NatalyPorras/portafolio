import { ArrowDownIcon, CheckIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { perfil } from "@/data/perfil";
import celular from "@/public/proyectos/sazon-de-casa/celular-inicio.jpg";
import escritorio from "@/public/proyectos/sazon-de-casa/escritorio.jpg";

const puntos = ["precio", "avances", "soporte"] as const;

export function Inicio() {
  const t = useTranslations("Inicio");

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pt-20 lg:pb-24"
    >
      <div>
        <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground sm:text-base">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          {t("saludo", {
            nombre: perfil.nombre,
            rol: perfil.rol.toLowerCase(),
            ciudad: perfil.ciudad.split(",")[0],
          })}
        </p>
        <h1
          id="inicio-titulo"
          className="mt-4 text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl xl:text-6xl"
        >
          {t.rich("titulo", {
            resalte: (texto) => <span className="text-primary">{texto}</span>,
          })}
        </h1>
        <p className="mt-5 max-w-[55ch] text-lg text-pretty text-muted-foreground">
          {t("bajada")}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/#proyectos">
              {t("verProyectos")}
              <ArrowDownIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/#contacto">{t("hablemos")}</Link>
          </Button>
        </div>
        <ul className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
          {puntos.map((punto) => (
            <li key={punto} className="flex items-center gap-2">
              <CheckIcon aria-hidden="true" className="size-4 text-primary" />
              {t(`puntos.${punto}`)}
            </li>
          ))}
        </ul>
      </div>

      <figure className="relative pb-8 pl-6 sm:pl-12">
        <div className="overflow-hidden rounded-xl border bg-card shadow-2xl shadow-primary/10">
          <div
            aria-hidden="true"
            className="flex items-center gap-1.5 border-b bg-muted px-3 py-2"
          >
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="ml-2 truncate rounded-md bg-background px-2 py-0.5 text-xs text-muted-foreground">
              sazon-de-casa-psi.vercel.app
            </span>
          </div>
          <Image
            src={escritorio}
            alt={t("captura", { nombre: perfil.nombre })}
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 90vw, 95vw"
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="absolute bottom-0 left-0 w-[26%] max-w-36 overflow-hidden rounded-[1.1rem] border-4 border-foreground bg-foreground shadow-xl">
          <Image
            src={celular}
            alt={t("capturaCelular")}
            sizes="144px"
            placeholder="blur"
            className="rounded-[0.8rem]"
          />
        </div>
        <figcaption className="mt-3 text-right text-sm text-muted-foreground">
          {t("etiquetaCaptura")}:{" "}
          <Link
            href="/#proyectos"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sazón de Casa
          </Link>
        </figcaption>
      </figure>
    </section>
  );
}
