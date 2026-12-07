import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NoEncontrada");
  return { title: t("tituloPestana") };
}

export default function NoEncontrada() {
  const t = useTranslations("NoEncontrada");

  return (
    <main className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 py-24 sm:px-8 sm:py-32">
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="text-3xl font-bold sm:text-4xl">{t("titulo")}</h1>
      <p className="text-lg text-muted-foreground">{t("texto")}</p>
      <Button asChild size="lg">
        <Link href="/">{t("volver")}</Link>
      </Button>
    </main>
  );
}
