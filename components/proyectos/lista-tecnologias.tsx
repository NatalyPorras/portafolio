import { cn } from "@/lib/utils";

export function ListaTecnologias({
  tecnologias,
  className,
}: {
  tecnologias: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {tecnologias.map((tecnologia) => (
        <li
          key={tecnologia}
          className="rounded-full border bg-background px-3 py-1 text-sm font-medium"
        >
          {tecnologia}
        </li>
      ))}
    </ul>
  );
}
