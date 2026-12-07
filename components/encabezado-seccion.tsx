import { cn } from "@/lib/utils";

type Props = {
  id: string;
  titulo: string;
  bajada?: string;
  className?: string;
};

/** Título de sección. El id sirve para que la sección se nombre con aria-labelledby. */
export function EncabezadoSeccion({ id, titulo, bajada, className }: Props) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
      >
        {titulo}
      </h2>
      {bajada && (
        <p className="mt-4 text-lg text-pretty text-muted-foreground">
          {bajada}
        </p>
      )}
    </div>
  );
}
