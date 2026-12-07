import { perfil } from "@/data/perfil";

// Base de la parte 1: las secciones llegan en las partes 2 a 4.
export default function Inicio() {
  return (
    <main>
      <section
        id="inicio"
        className="mx-auto flex min-h-[60svh] max-w-6xl flex-col justify-center gap-4 px-5 py-20 sm:px-8"
      >
        <p className="font-medium text-primary">{perfil.rol}</p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          {perfil.nombre}
        </h1>
      </section>
    </main>
  );
}
