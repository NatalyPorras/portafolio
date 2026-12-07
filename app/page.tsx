import { ComoTrabajo } from "@/components/secciones/como-trabajo";
import { Inicio } from "@/components/secciones/inicio";
import { Servicios } from "@/components/secciones/servicios";
import { SobreMi } from "@/components/secciones/sobre-mi";

// Proyectos llega en la parte 3 y Contacto en la parte 4.
export default function PaginaInicio() {
  return (
    <main>
      <Inicio />
      <Servicios />
      <ComoTrabajo />
      <SobreMi />
    </main>
  );
}
