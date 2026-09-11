# 🆘 Abstrite - Centro de Ayuda

## Especificación Técnica y Alcance

**Documento:** ESPEC-2026-002
**Versión:** 0.3
**Fecha:** Viernes, 11 de septiembre de 2026
**Preparado por:** Ingeniería Frontend  
**Estado:** Release v0.3

---

## 1. Resumen ejecutivo

**Abstrite** es un centro de ayuda moderno con carga asíncrona de datos,
estados de UX y búsqueda en vivo con filtrado instantáneo.

## 2. Alcance

### Incluido (v0.3)

- Formulario de solicitud
- Dark mode con persistencia
- localStorage API

### Excluido (fuera de alcance v0.3)

- Páginas de detalle de artículos

## 3. Requisitos funcionales

| ID    | Requisito                                       | Prioridad | Estado v0.3 |
| ----- | ----------------------------------------------- | --------- | ----------- |
| RF-01 | Renderizar 6 tarjetas temáticas desde datos     | Alta      | ✔ Cumplido  |
| RF-02 | Grid responsivo (4→2→1 columnas según viewport) | Alta      | ✔ Cumplido  |
| RF-03 | Footer multicolumna data-driven                 | Alta      | ✔ Cumplido  |
| RF-04 | Buscador con filtrado en vivo                   | Alta      | ✔ Cumplido  |
| RF-05 | Carga asíncrona de datos (fetch)                | Media     | ✔ Cumplido  |
| RF-06 | Estados de UX (loading/error)                   | Media     | ✔ Cumplido  |

## 4. Requisitos no funcionales

| ID     | Requisito                                                          |
| ------ | ------------------------------------------------------------------ |
| RNF-01 | JavaScript vanilla, sin frameworks ni librerías                    |
| RNF-02 | Arquitectura modular: HTML + CSS multi-archivo + JS modular        |
| RNF-03 | Cero dependencias externas (tipografías e iconos locales)          |
| RNF-04 | Semántica HTML y accesibilidad básica (aria-label, alt decorativo) |
| RNF-05 | Design tokens (variables CSS) para consistencia visual             |
| RNF-06 | BEM para nomenclatura de componentes                               |

## 5. Stack Tecnológico

> ![CSS](https://img.shields.io/badge/CSS-Variables-1572b6?style=flat&logo=css3)
> ![Pnpm](https://img.shields.io/badge/PNPM-Variables-1572b6?style=flat&logo=PNPM)
> ![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?style=flat&logo=javascript)

## Licencia

MIT

## 👨‍💻 Autor

Julián Lobón - Desarrollador Frontend
"No solo aprendí a codificar. Aprendí a pensar como arquitecto."
