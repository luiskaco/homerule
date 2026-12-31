---
name: new-feature
description: "Antes de iniciar cualquier tarea nueva — define el plan, crea la rama git y actualiza 02_TASKS.md"
metadata:
  kind: workflow
---

# Workflow: Nueva Feature

# Invocar con: /new-feature

Al ejecutar este workflow, seguir estos pasos antes de escribir código:

---

## 🚀 Inicio de Feature

### 1. Definir la tarea

- ¿Qué problema resuelve esta feature?
- ¿Qué archivos se van a modificar?
- ¿Hay decisiones arquitectónicas que tomar antes de empezar?

### 2. Actualizar 02_TASKS.md (obligatorio)

Si `/docs/02_TASKS.md` no existe — crearlo con esta estructura (la de la
plantilla del kit):

```markdown
# Tareas

## Dónde quedó
- **Última actualización:** YYYY-MM-DD
- **Dónde quedó:**
- **Próximo paso:**
- **Bloqueos:**

## Abiertas
```

Agregar la tarea nueva en `## Abiertas`, en 2–3 líneas, con ID correlativo y el
requisito de `01_PRD.md` que cubre (si no hay requisito, decir por qué). Si ya
está en el tope (10, o el que fije el `AGENTS.md`), la tarea nueva va en espera a
`docs/BACKLOG.md`, una línea con su ID y sin detalle, y se le avisa al usuario.
Si es más urgente que alguna abierta, preguntar cuál pasa a espera.

```
- [ ] **T-07 — [nombre de la tarea]** · `RF-03`
  Hecho cuando: [criterio verificable — qué test pasa o qué se observa]
```

- [ ] `03_DECISIONS.md` — si hay decisión arquitectónica, documentarla como ADR antes de codificar

### 3. Crear rama git

```bash
git checkout -b feat/nombre-descriptivo
# o
git checkout -b fix/nombre-descriptivo
```

### 4. Verificar contexto

- [ ] ¿El stack real del proyecto está en `AGENTS.md`? (Nombre y base de datos)
- [ ] ¿Hay dependencias que instalar antes de empezar?
- [ ] ¿Afecta el modelo de datos? → revisar `DATA_MODEL.md` primero

### 5. Plan de ejecución

Describir en 3-5 pasos concretos qué se va a implementar y esperar la aprobación
antes de escribir código. Si la tarea es grande o la va a programar otro agente,
usar la skill `project-planning`: deja un plan de una página en
`docs/plans/T-xx.md`, enlazado desde `02_TASKS.md`.

