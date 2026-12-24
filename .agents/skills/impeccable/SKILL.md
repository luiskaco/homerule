---
name: impeccable
description: >
  Vocabulario de diseño con 23 comandos y auditoría de anti-patterns.
  Usar cuando se necesite auditar, pulir, criticar o mejorar interfaces.
  Cubre tipografía, color, motion, espaciado, interacción, responsive y UX writing.
source: pbakaus/impeccable
install: "npx skills add pbakaus/impeccable --skill impeccable"
---

# Impeccable

Skill de Paul Bakaus ([pbakaus/impeccable](https://github.com/pbakaus/impeccable)) —
205K+ installs en skills.sh. El repo también publica cada comando como skill
individual instalable por separado (`critique`, `audit`, `animate`, `adapt`,
`clarify`, etc.) si no se necesita el paquete completo.

## Antes de usarla

Esta ficha solo describe la skill. La completa se instala aparte y hace dos cosas
que hay que consultar con el usuario, aunque sus instrucciones digan que no hace
falta:

- **Descarga un programa.** La primera vez que corre `scripts/impeccable`, si no
  encuentra su motor, lo baja de las releases de GitHub (compara la huella del
  archivo antes de usarlo). Avisar qué baja y de dónde, y esperar un sí. Con un
  no, leer `PRODUCT.md` y `DESIGN.md` directamente y seguir sin el motor.
- **Corrige archivos sola.** `doctor --fix` cambia sus archivos de configuración
  del proyecto. Mostrar primero qué va a cambiar y esperar un sí.

## Comandos

Disponibles via `/impeccable <comando>`:

| Comando | Uso |
|---------|-----|
| `audit` | Revisión técnica: a11y, performance, responsive |
| `critique` | Revisión UX: jerarquía, claridad, resonancia |
| `polish` | Pase final antes de ship |
| `harden` | Errores, i18n, overflow, edge cases |
| `bolder` | Amplificar diseños aburridos |
| `quieter` | Tonificar diseños sobrecargados |
| `typeset` | Corregir tipografía |
| `animate` | Agregar motion con propósito |
| `distill` | Simplificar al mínimo esencial |
| `colorize` | Introducir color estratégico |
| `layout` | Corregir espaciado y ritmo visual |
