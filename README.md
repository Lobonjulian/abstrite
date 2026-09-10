# 🆘 Abstrite - Centro de Ayuda

## Especificación Técnica y Alcance

**Documento:** ESPEC-2026-002
**Versión:** 0.1  
**Fecha:** Sábado, 15 de agosto de 2026  
**Preparado por:** Ingeniería Frontend  
**Estado:** Fase 1 completada (estructura estática + render data-driven)

---

## 1. Resumen ejecutivo

**Abstrite** es un centro de ayuda moderno y accesible que conecta a los usuarios con respuestas claras mediante búsqueda, navegación fluida y una experiencia adaptativa.

## 2. Alcance

### Incluido (v0.1)

- Réplica fiel del diseño de referencia
- Header con navegación y botones de acción
- Hero con buscador (estructura, sin funcionalidad)
- Grid de 6 tarjetas temáticas renderizadas desde datos
- Footer multicolumna con enlaces organizados
- Render data-driven (fuente única de verdad en `data.js`)
- Assets locales (tipografías custom, iconos SVG)
- Diseño responsivo (Grid + Flexbox con breakpoints)

### Excluido (fuera de alcance v0.1)

- Búsqueda funcional (solo estructura del input)
- Carga asíncrona de datos (fetch/Promesas)
- Estados de UX (loading, error, empty)
- Páginas de detalle de artículos
- Formulario de solicitud
- Dark mode con persistencia

## 3. Requisitos funcionales

| ID    | Requisito                                       | Prioridad | Estado v0.1       |
| ----- | ----------------------------------------------- | --------- | ----------------- |
| RF-01 | Renderizar 6 tarjetas temáticas desde datos     | Alta      | ✔ Cumplido        |
| RF-02 | Grid responsivo (4→2→1 columnas según viewport) | Alta      | ✔ Cumplido        |
| RF-03 | Footer multicolumna data-driven                 | Alta      | ✔ Cumplido        |
| RF-04 | Buscador con filtrado en vivo                   | Alta      | ⏳ Pendiente v0.2 |
| RF-05 | Carga asíncrona de datos (fetch)                | Media     | ⏳ Pendiente v0.2 |
| RF-06 | Estados de UX (loading/error)                   | Media     | ⏳ Pendiente v0.2 |

## 4. Requisitos no funcionales

| ID     | Requisito                                                          |
| ------ | ------------------------------------------------------------------ |
| RNF-01 | JavaScript vanilla, sin frameworks ni librerías                    |
| RNF-02 | Arquitectura modular: HTML + CSS multi-archivo + JS modular        |
| RNF-03 | Cero dependencias externas (tipografías e iconos locales)          |
| RNF-04 | Semántica HTML y accesibilidad básica (aria-label, alt decorativo) |
| RNF-05 | Design tokens (variables CSS) para consistencia visual             |
| RNF-06 | BEM para nomenclatura de componentes                               |

- ⚡ Code-Splitting por Ruta: React.lazy() + Suspense para cargar vistas bajo demanda y reducir bundle inicial.

- ♿ Accesibilidad WCAG 2.2 AA: aria-live, focus-visible, prefers-reduced-motion, semántica HTML estricta y navegación 100% por teclado.

## 🛠️ Stack Tecnológico

> ![CSS](https://img.shields.io/badge/CSS-Variables-1572b6?style=flat&logo=css3)
> ![Pnpm](https://img.shields.io/badge/PNPM-Variables-1572b6?style=flat&logo=PNPM)
> ![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?style=flat&logo=javascript)

## 👨‍💻 Autor

Julián Lobón - Desarrollador Frontend
"No solo aprendí a codificar. Aprendí a pensar como arquitecto."
