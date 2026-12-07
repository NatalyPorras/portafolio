"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

/**
 * El ícono se elige con CSS (clase .dark en <html>), así el servidor y el
 * navegador pintan lo mismo y no hay saltos al cargar.
 */
export function BotonTema() {
  const t = useTranslations("Tema");
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11"
      aria-label={t("cambiar")}
      title={t("cambiar")}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <MoonIcon className="size-5 dark:hidden" />
      <SunIcon className="hidden size-5 dark:block" />
    </Button>
  );
}
