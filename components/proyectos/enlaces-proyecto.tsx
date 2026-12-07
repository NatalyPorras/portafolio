import { ArrowUpRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { IconoGitHub } from "@/components/iconos-marca";
import { Button } from "@/components/ui/button";
import type { Proyecto } from "@/data/projects";

/** Botones a la demo y al repositorio; se abren en otra pestaña. */
export function EnlacesProyecto({
  proyecto,
}: {
  proyecto: Pick<Proyecto, "demoUrl" | "repoUrl">;
}) {
  const t = useTranslations("Proyectos");

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button asChild>
        <a href={proyecto.demoUrl} target="_blank" rel="noopener noreferrer">
          {t("demo")}
          <ArrowUpRightIcon aria-hidden="true" />
          <span className="sr-only">{t("nuevaPestana")}</span>
        </a>
      </Button>
      <Button asChild variant="outline">
        <a href={proyecto.repoUrl} target="_blank" rel="noopener noreferrer">
          <IconoGitHub />
          {t("codigo")}
          <span className="sr-only">{t("nuevaPestana")}</span>
        </a>
      </Button>
    </div>
  );
}
