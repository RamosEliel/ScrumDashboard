import './App.css'

// Data
const ROLES = [
  {
    id: 1,
    name: 'Product Owner',
    icon: '👑',
    description: 'Dueño del producto',
    responsibilities: ['Gestiona el Product Backlog', 'Prioriza features', 'Define criterios de aceptación', 'Acepta o rechaza el incremento']
  },
  {
    id: 2,
    name: 'Scrum Master',
    icon: '🎯',
    description: 'Facilitador del equipo',
    responsibilities: ['Elimina obstáculos', 'Facilita eventos Scrum', 'Coaching del equipo', 'Protege al equipo de interrupciones']
  },
  {
    id: 3,
    name: 'Equipo de Desarrollo',
    icon: '👥',
    description: 'Equipo auto-organizado y multifuncional',
    responsibilities: ['Entrega incremento potencialmente utilizable', 'Estima tareas en Story Points', 'Colabora activamente', 'Se responsabiliza colectivamente']
  }
]

const EVENTS = [
  {
    id: 1,
    name: 'Sprint Planning',
    icon: '📅',
    duration: '2-8 horas',
    participants: 'Equipo completo',
    purpose: 'Definir qué se puede entregar y cómo',
    color: '#4F46E5'
  },
  {
    id: 2,
    name: 'Daily Standup',
    icon: '☀️',
    duration: '15 minutos',
    participants: 'Equipo de Desarrollo',
    purpose: 'Sincronizar progreso y planificar el día',
    color: '#10B981'
  },
  {
    id: 3,
    name: 'Sprint Review',
    icon: '🎬',
    duration: '1-4 horas',
    participants: 'Equipo + Stakeholders',
    purpose: 'Demostrar el incremento terminado',
    color: '#F59E0B'
  },
  {
    id: 4,
    name: 'Sprint Retrospective',
    icon: '🔄',
    duration: '1.5-3 horas',
    participants: 'Equipo completo',
    purpose: 'Reflexionar y mejorar el proceso',
    color: '#EF4444'
  }
]

const ARTIFACTS = [
  {
    id: 1,
    name: 'Product Backlog',
    icon: '📋',
    description: 'Lista priorizada y ordenada de todo lo que necesita el producto',
    owner: 'Product Owner',
    color: '#4F46E5'
  },
  {
    id: 2,
    name: 'Sprint Backlog',
    icon: '✅',
    description: 'Elementos del Product Backlog seleccionados para el sprint + plan de entrega',
    owner: 'Equipo de Desarrollo',
    color: '#10B981'
  },
  {
    id: 3,
    name: 'Incremento',
    icon: '🚀',
    description: 'La suma de todos los elementos completados más los incrementos anteriores',
    owner: 'Equipo completo',
    color: '#F59E0B'
  }
]

const CONCEPTS = [
  {
    id: 1,
    title: 'Sprint',
    icon: '⏱️',
    definition: 'Ciclo de trabajo de tiempo fijo (2-4 semanas) durante el cual se crea un incremento potencialmente utilizable',
    example: 'Un sprint de 2 semanas donde el equipo desarrolla y entrega nuevas funcionalidades'
  },
  {
    id: 2,
    title: 'User Story',
    icon: '📝',
    definition: 'Descripción corta de una funcionalidad desde la perspectiva del usuario final',
    example: 'Como usuario, quiero poder restablecer mi contraseña para poder acceder a mi cuenta'
  },
  {
    id: 3,
    title: 'Story Points',
    icon: '🎯',
    definition: 'Unidad de medida relativa para estimar el esfuerzo requerido para completar un elemento',
    example: 'Una tarea simple = 1 punto, una tarea compleja = 8 puntos'
  },
  {
    id: 4,
    title: 'Velocity',
    icon: '📊',
    definition: 'Cantidad de Story Points que un equipo completa en un sprint',
    example: 'Si el equipo completó 40 puntos en el último sprint, su velocity es 40'
  },
  {
    id: 5,
    title: 'Definition of Done',
    icon: '✨',
    definition: 'Criterios que deben cumplirse para considerar un elemento completo',
    example: 'Código implementado, pruebas passing, documentación actualizada, desplegado en QA'
  }
]

const SPRINT_DAYS = [
  { day: 1, label: 'Día 1' },
  { day: 2, label: 'Día 2' },
  { day: 3, label: 'Día 3' },
  { day: 4, label: 'Día 4' },
  { day: 5, label: 'Día 5' },
  { day: 6, label: 'Día 6' },
  { day: 7, label: 'Día 7' },
  { day: 8, label: 'Día 8' },
  { day: 9, label: 'Día 9' },
  { day: 10, label: 'Día 10' }
]

const burndownData = [
  { day: 1, points: 40 },
  { day: 2, points: 36 },
  { day: 3, points: 30 },
  { day: 4, points: 28 },
  { day: 5, points: 22 },
  { day: 6, points: 18 },
  { day: 7, points: 12 },
  { day: 8, points: 10 },
  { day: 9, points: 5 },
  { day: 10, points: 0 }
]

// Components
function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1>🎯 Metodología Scrum</h1>
        <p className="subtitle">Una guía visual completa del framework ágil más popular</p>
      </div>
    </header>
  )
}

function Section({ title, icon, children }) {
  return (
    <section className="section">
      <h2 className="section-title">
        <span className="section-icon">{icon}</span>
        {title}
      </h2>
      <div className="section-content">{children}</div>
    </section>
  )
}

function RoleCard({ role }) {
  return (
    <div className="card role-card">
      <div className="role-icon">{role.icon}</div>
      <h3 className="role-name">{role.name}</h3>
      <p className="role-description">{role.description}</p>
      <ul className="responsibilities">
        {role.responsibilities.map((resp, idx) => (
          <li key={idx}>{resp}</li>
        ))}
      </ul>
    </div>
  )
}

function EventCard({ event }) {
  return (
    <div className="card event-card" style={{ borderLeftColor: event.color }}>
      <div className="event-header">
        <span className="event-icon">{event.icon}</span>
        <h3 className="event-name">{event.name}</h3>
      </div>
      <div className="event-details">
        <div className="event-detail">
          <span className="detail-label">⏱️ Duración:</span>
          <span className="detail-value">{event.duration}</span>
        </div>
        <div className="event-detail">
          <span className="detail-label">👥 Participantes:</span>
          <span className="detail-value">{event.participants}</span>
        </div>
      </div>
      <p className="event-purpose">{event.purpose}</p>
    </div>
  )
}

function ArtifactCard({ artifact }) {
  return (
    <div className="card artifact-card">
      <div className="artifact-icon" style={{ backgroundColor: artifact.color + '20' }}>
        {artifact.icon}
      </div>
      <h3 className="artifact-name">{artifact.name}</h3>
      <p className="artifact-description">{artifact.description}</p>
      <div className="artifact-owner">
        <span className="owner-label">Propietario:</span>
        <span className="owner-value" style={{ color: artifact.color }}>{artifact.owner}</span>
      </div>
    </div>
  )
}

function ConceptCard({ concept }) {
  return (
    <div className="card concept-card">
      <div className="concept-header">
        <span className="concept-icon">{concept.icon}</span>
        <h3 className="concept-title">{concept.title}</h3>
      </div>
      <p className="concept-definition">{concept.definition}</p>
      <div className="concept-example">
        <span className="example-label">Ejemplo:</span>
        <span className="example-text">{concept.example}</span>
      </div>
    </div>
  )
}

function SprintCycleDiagram() {
  return (
    <div className="cycle-container">
      <div className="cycle-diagram">
        <div className="cycle-item planning">
          <div className="cycle-icon">📅</div>
          <span>Sprint Planning</span>
        </div>
        <div className="cycle-arrow">→</div>
        <div className="cycle-item development">
          <div className="cycle-icon">⚙️</div>
          <span>Desarrollo</span>
        </div>
        <div className="cycle-arrow">→</div>
        <div className="cycle-item review">
          <div className="cycle-icon">🎬</div>
          <span>Sprint Review</span>
        </div>
        <div className="cycle-arrow">→</div>
        <div className="cycle-item retrospective">
          <div className="cycle-icon">🔄</div>
          <span>Retrospective</span>
        </div>
        <div className="cycle-arrow loop">↻</div>
      </div>
      <p className="cycle-description">
        El ciclo Scrum se repite en cada sprint, permitiendo entregas incrementales y mejora continua
      </p>
    </div>
  )
}

function BurndownChart() {
  const maxPoints = 40
  const chartHeight = 200
  const chartWidth = 600
  const padding = 40

  const xStep = (chartWidth - padding * 2) / (burndownData.length - 1)
  const yScale = (chartHeight - padding) / maxPoints

  const points = burndownData.map((d, i) => ({
    x: padding + i * xStep,
    y: chartHeight - d.points * yScale
  }))

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <div className="burndown-container">
      <h3 className="chart-title">📉 Ejemplo de Burndown Chart</h3>
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="burndown-chart">
        {/* Grid lines */}
        {[0, 10, 20, 30, 40].map((val) => (
          <g key={val}>
            <line
              x1={padding}
              y1={chartHeight - val * yScale}
              x2={chartWidth - padding}
              y2={chartHeight - val * yScale}
              stroke="#E2E8F0"
              strokeDasharray="4"
            />
            <text x={padding - 10} y={chartHeight - val * yScale + 4} textAnchor="end" className="axis-label">
              {val}
            </text>
          </g>
        ))}

        {/* X axis labels */}
        {SPRINT_DAYS.filter((_, i) => i % 2 === 0).map((d, i) => (
          <text
            key={d.day}
            x={padding + i * 2 * xStep}
            y={chartHeight - 10}
            textAnchor="middle"
            className="axis-label"
          >
            {d.label}
          </text>
        ))}

        {/* Line */}
        <path d={pathD} fill="none" stroke="#4F46E5" strokeWidth="3" strokeLinecap="round" />

        {/* Points */}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="5" fill="#4F46E5" />
        ))}
      </svg>
      <p className="chart-description">
        El Burndown Chart muestra el trabajo restante (Story Points) a lo largo del sprint.
        La línea descendente indica que el equipo está progresando correctamente.
      </p>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>Framework Scrum © 2001-2025 - Scrum Alliance y Scrum.org</p>
      <p>Esta es una guía educativa sobre la metodología Scrum</p>
    </footer>
  )
}

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <Section title="Los 3 Pilares de Scrum" icon="🏛️">
          <div className="pillars">
            <div className="pillar">
              <div className="pillar-icon">👁️</div>
              <h3>Transparencia</h3>
              <p>Todos los aspectos del proceso deben ser visibles para quienes lo afectan</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">🔍</div>
              <h3>Inspección</h3>
              <p>Permite detectar variaciones y problemas de manera temprana</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">⚡</div>
              <h3>Adaptación</h3>
              <p>Ajustar el proceso cuando se detectan desviaciones</p>
            </div>
          </div>
        </Section>

        <Section title="Los 3 Roles de Scrum" icon="👥">
          <div className="cards-grid">
            {ROLES.map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        </Section>

        <Section title="Los 4 Eventos de Scrum" icon="📆">
          <div className="cards-grid">
            {EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </Section>

        <Section title="Los 3 Artefactos de Scrum" icon="📦">
          <div className="cards-grid three-cols">
            {ARTIFACTS.map((artifact) => (
              <ArtifactCard key={artifact.id} artifact={artifact} />
            ))}
          </div>
        </Section>

        <Section title="Ciclo del Sprint" icon="🔄">
          <SprintCycleDiagram />
        </Section>

        <Section title="Conceptos Clave" icon="💡">
          <div className="concepts-grid">
            {CONCEPTS.map((concept) => (
              <ConceptCard key={concept.id} concept={concept} />
            ))}
          </div>
        </Section>

        <Section title="Ejemplo Visual: Burndown Chart" icon="📉">
          <BurndownChart />
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default App
