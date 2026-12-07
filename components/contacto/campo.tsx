import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";

type Props = {
  id: string;
  etiqueta: ReactNode;
  ayuda?: string;
  error?: string;
  children: ReactNode;
};

/** Etiqueta, control, texto de ayuda y error. El control debe usar `atributosCampo`. */
export function Campo({ id, etiqueta, ayuda, error, children }: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor={id}>{etiqueta}</Label>
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-sm text-muted-foreground">
          {ayuda}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Une el control con su ayuda y su error para los lectores de pantalla. */
export function atributosCampo(
  id: string,
  { error, ayuda = false }: { error?: string; ayuda?: boolean } = {},
) {
  const descripcion = [ayuda && `${id}-ayuda`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ");

  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": descripcion || undefined,
  };
}
