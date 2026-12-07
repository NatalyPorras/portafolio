import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  /** Dirección que se muestra en la barra, sin https://. */
  direccion: string;
  children: ReactNode;
  className?: string;
};

/** Ventana de navegador dibujada alrededor de una captura. */
export function MarcoNavegador({ direccion, children, className }: Props) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card shadow-2xl shadow-primary/10",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b bg-muted px-3 py-2"
      >
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="ml-2 truncate rounded-md bg-background px-2 py-0.5 text-xs text-muted-foreground">
          {direccion}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Quita el protocolo para mostrar la dirección como en la barra del navegador. */
export function direccionVisible(url: string) {
  return url.replace(/^https?:\/\//, "");
}
