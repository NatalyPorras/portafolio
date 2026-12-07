import { ComoTrabajo } from "@/components/secciones/como-trabajo";
import { Contacto } from "@/components/secciones/contacto";
import { Inicio } from "@/components/secciones/inicio";
import { Proyectos } from "@/components/secciones/proyectos";
import { Servicios } from "@/components/secciones/servicios";
import { SobreMi } from "@/components/secciones/sobre-mi";

export default function PaginaInicio() {
  return (
    <main>
      <Inicio />
      <Servicios />
      <Proyectos />
      <ComoTrabajo />
      <SobreMi />
      <Contacto />
    </main>
  );
}
