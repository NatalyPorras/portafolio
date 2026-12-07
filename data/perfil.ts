/**
 * Tus datos personales. Los campos marcados con "MARCADOR" están pendientes:
 * cámbialos aquí y se actualizan en toda la página.
 */
export const perfil = {
  nombre: "Nataly Porras",
  iniciales: "NP",
  rol: "Dev full stack",
  ciudad: "Lima, Perú",
  /** Número con código de país, sin + ni espacios. */
  whatsapp: "51953263944",
  correo: "natalypc27@gmail.com",
  github: "https://github.com/NatalyPorras",
  /** MARCADOR: tu enlace de LinkedIn, por ejemplo https://www.linkedin.com/in/tu-usuario */
  linkedin: "",
  /** MARCADOR: ruta de tu foto dentro de public/, por ejemplo "/foto.jpg". */
  foto: "",
  tecnologias: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "Git y GitHub",
    "Vercel",
  ],
} as const;
