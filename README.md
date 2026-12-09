# Nataly Porras · Portafolio

Mi página personal como dev full stack: qué hago, los proyectos que he construido, cómo trabajo y una forma directa de escribirme por WhatsApp.

**Demo en vivo:** [nataly-porras.vercel.app](https://nataly-porras.vercel.app)

![Inicio en escritorio, con el titular y una vista de Sazón de Casa en computadora y celular](docs/capturas/escritorio.jpg)

![Inicio, proyectos y contacto en celular](docs/capturas/celular.jpg)

## Funcionalidades

- **Servicios** explicados para negocios, sin tecnicismos
- **Proyectos** con una página de caso cada uno: el problema, la solución, las funcionalidades, los resultados, la demo y el código
- **Contacto por WhatsApp:** el formulario valida los datos y abre WhatsApp con el mensaje ya escrito
- **Modo claro y oscuro**, que respeta la preferencia del sistema y recuerda la elección
- **SEO:** datos de persona para Google (schema.org), imagen para compartir en redes, sitemap y robots
- **Accesible y rápida:** 100 en rendimiento, accesibilidad, buenas prácticas y SEO (Lighthouse en celular y escritorio, medido en local)

## Tecnologías

Next.js (App Router, Cache Components), TypeScript, Tailwind CSS, shadcn/ui, next-intl, next-themes, react-hook-form y zod.

## Cómo correrlo en local

Necesitas Node.js 22.18 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

| Comando             | Qué hace                                         |
| ------------------- | ------------------------------------------------ |
| `npm test`          | Prueba la validación del formulario y el mensaje |
| `npm run lint`      | Revisa el código                                 |
| `npm run typecheck` | Revisa los tipos                                 |
| `npm run build`     | Genera la versión de producción                  |

## Dónde cambiar cada cosa

| Qué cambiar                                         | Dónde                                      |
| --------------------------------------------------- | ------------------------------------------ |
| Nombre, WhatsApp, correo, redes, foto y tecnologías | `data/perfil.ts`                           |
| Proyectos                                           | `data/projects.ts`                         |
| Capturas de los proyectos                           | `public/proyectos`                         |
| Textos de todas las secciones                       | `messages/es.json`                         |
| Colores                                             | `app/globals.css`                          |
| Dirección pública (dominio propio)                  | `NEXT_PUBLIC_SITE_URL`, ver `.env.example` |

## Créditos

Los íconos de redes son de [Simple Icons](https://simpleicons.org); el resto, de [Lucide](https://lucide.dev).
