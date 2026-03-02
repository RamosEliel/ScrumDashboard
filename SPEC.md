# Dashboard Visual de Metodología Scrum - Especificación

## 1. Project Overview
- **Nombre**: ScrumDashboard
- **Tipo**: Aplicación web (React + Vite)
- **Funcionalidad**: Dashboard visual educativa que explica todos los conceptos de la metodología Scrum

## 2. UI/UX Specification

### Estructura
- Pantalla principal con scroll vertical
- Header con título principal y subtítulo
- Secciones para cada área de Scrum:
  - Roles (Product Owner, Scrum Master, Equipo de Desarrollo)
  - Eventos (Sprint Planning, Daily Standup, Sprint Review, Sprint Retrospective)
  - Artefactos (Product Backlog, Sprint Backlog, Incremento)
  - Ciclo del Sprint (diagrama visual)
  - Conceptos Clave (Sprint, User Stories, Story Points, Velocity, Burndown)

### Componentes
- `RoleCard`: Tarjeta con icono, nombre, descripción y lista de responsabilidades
- `EventCard`: Tarjeta con icono, nombre, duración, participantes y propósito
- `ArtifactCard`: Tarjeta con icono, nombre, descripción y propietario
- `SprintCycle`: Diagrama visual del ciclo Scrum con flechas
- `ConceptSection`: Sección explicativa de conceptos clave

### Colores
- Primario: #4F46E5 (indigo)
- Secundario: #10B981 (emerald)
- Acento: #F59E0B (amber)
- Fondo: #F8FAFC
- Cards: #FFFFFF
- Texto primario: #1E293B
- Texto secundario: #64748B
- Borde: #E2E8F0

### Tipografía
- Font Family: System default
- Títulos de sección: 28px bold
- Títulos de tarjetas: 18px semibold
- Body: 14px regular
- Labels: 12px medium

## 3. Contenido

### Roles de Scrum
1. **Product Owner** 👑
   - Dueño del producto
   - Gestiona el Product Backlog, prioriza features, define criterios de aceptación

2. **Scrum Master** 🎯
   - Facilitador del equipo
   - Elimina obstáculos, facilita eventos Scrum, coaching del equipo

3. **Equipo de Desarrollo** 👥
   - Equipo auto-organizado
   - Entrega incremento, estima tareas, colabora activamente

### Eventos de Scrum
1. **Sprint Planning** - 2-8 horas - Equipo completo - Planificar el trabajo del sprint
2. **Daily Standup** - 15 minutos - Equipo de desarrollo - Sincronizar progreso diario
3. **Sprint Review** - 1-4 horas - Equipo + stakeholders - Demostrar incremento terminado
4. **Sprint Retrospective** - 1.5-3 horas - Equipo completo - Mejorar proceso

### Artefactos de Scrum
1. **Product Backlog** 📋 - Lista priorizada de requisitos - Propietario: Product Owner
2. **Sprint Backlog** ✅ - Elementos seleccionados para el sprint - Propietario: Equipo de Desarrollo
3. **Incremento** 🚀 - Producto usable y potencialmente desplegable - Propietario: Equipo completo

### Conceptos Clave
- Sprint: Ciclo de desarrollo de 2-4 semanas
- User Story: Requisito desde la perspectiva del usuario
- Story Points: Estimación relativa del esfuerzo
- Velocity: Cantidad de trabajo completado por sprint
- Burndown Chart: Gráfico de trabajo restante vs tiempo