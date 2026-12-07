import { ComoTrabajo } from "@/components/secciones/como-trabajo";
import { Inicio } from "@/components/secciones/inicio";
import { Proyectos } from "@/components/secciones/proyectos";
import { Servicios } from "@/components/secciones/servicios";
import { SobreMi } from "@/components/secciones/sobre-mi";

// Contacto llega en la parte 4.
export default function PaginaInicio() {
  return (
    <main>
      <Inicio />
      <Servicios />
      <Proyectos />
      <ComoTrabajo />
      <SobreMi />
    </main>
  );
}
