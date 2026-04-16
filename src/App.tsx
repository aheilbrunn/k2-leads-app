import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Priority = 'Alta' | 'Media' | 'Baja'
type Stage = 'Nuevo' | 'Contactado' | 'Calificado' | 'Reunión agendada' | 'Propuesta enviada' | 'Negociación' | 'Ganado' | 'Descartado'

type Lead = {
  id: string
  contact: string
  company: string
  role: string
  phone: string
  email: string
  source: string
  sector: string
  location: string
  service: string
  stage: Stage
  priority: Priority
  nextAction: string
  nextActionDate?: string
  meetingDate?: string
  viability: string
  notes: string
}

const initialLeads: Lead[] = [
  {
    id: 'K2-001',
    contact: 'Fredy Achircana',
    company: 'Ares SAC',
    role: 'Jefe de seguridad',
    phone: '51921800987',
    email: 'Fredy.achircana@hocplc.com',
    source: 'Meta',
    sector: 'Minería',
    location: 'Ayacucho',
    service: 'Seguridad para mina',
    stage: 'Propuesta enviada',
    priority: 'Alta',
    nextAction: 'Llamar a gerente de seguridad patrimonial y validar feedback de propuesta',
    nextActionDate: '2026-04-17',
    meetingDate: '2026-04-20',
    viability: 'Sí',
    notes: 'Cotización referencial y especializada ya enviadas. Lead caliente.'
  },
  {
    id: 'K2-002',
    contact: 'Guillermo Fajardo',
    company: 'Southern Perú',
    role: 'Jefe de seguridad',
    phone: '51941918823',
    email: 'Gfajardo@southernperu.com.pe',
    source: 'Meta',
    sector: 'Minería',
    location: 'Arequipa',
    service: 'Seguridad armada contra mineros ilegales',
    stage: 'Reunión agendada',
    priority: 'Alta',
    nextAction: 'Preparar reunión y levantar requerimiento detallado',
    nextActionDate: '2026-04-21',
    meetingDate: '2026-04-22',
    viability: 'Por validar',
    notes: 'Ya hubo reunión presencial. Falta info de necesidad exacta.'
  },
  {
    id: 'K2-003',
    contact: 'Marco Antonio Palomino Moreno',
    company: 'Maersk',
    role: 'Jefe de seguridad',
    phone: '51989636612',
    email: 'marco.palomino@maersk.com',
    source: 'Meta',
    sector: 'Logística',
    location: 'Callao',
    service: 'Resguardo / control tecnológico urbano',
    stage: 'Reunión agendada',
    priority: 'Alta',
    nextAction: 'Hacer seguimiento a licitación e identificar decisor de compras',
    nextActionDate: '2026-04-18',
    meetingDate: '2026-04-26',
    viability: 'Sí',
    notes: 'Interés real. Ya hubo conversación sobre requerimientos.'
  },
  {
    id: 'K2-004',
    contact: 'Roberto Calderón',
    company: 'Komercia',
    role: 'Gerente general',
    phone: '51993161381',
    email: 'rob.calderon@komercia.pe',
    source: 'Meta',
    sector: 'Logística',
    location: 'Lima',
    service: 'Resguardo de containers',
    stage: 'Reunión agendada',
    priority: 'Alta',
    nextAction: 'Enviar propuesta comercial posterior a reunión',
    nextActionDate: '2026-04-17',
    meetingDate: '2026-04-21',
    viability: 'Sí',
    notes: 'Equipo K2 ya sostuvo reunión.'
  },
  {
    id: 'K2-005',
    contact: 'Gustavo Hely García Cerron',
    company: 'Business Networking SAC',
    role: 'Gerente general',
    phone: '51903291103',
    email: 'ceo@businetsac.com',
    source: 'Meta',
    sector: 'Minería',
    location: 'Lambayeque',
    service: 'Seguridad para yacimiento (por confirmar)',
    stage: 'Contactado',
    priority: 'Media',
    nextAction: 'Volver a contactar y definir necesidad exacta',
    nextActionDate: '2026-04-18',
    viability: 'Por validar',
    notes: 'Pendiente respuesta.'
  },
  {
    id: 'K2-006',
    contact: 'Sam Cordova Quispe',
    company: 'Praxis Rcology',
    role: '',
    phone: '51947291933',
    email: 's.cordova@praxisecologycom.pe',
    source: 'Meta',
    sector: '',
    location: '',
    service: '',
    stage: 'Contactado',
    priority: 'Media',
    nextAction: 'Calificar lead y levantar contexto de necesidad',
    nextActionDate: '2026-04-18',
    viability: 'Por validar',
    notes: 'Lead nuevo, todavía verde.'
  },
  {
    id: 'K2-007',
    contact: 'Nestor Jaico',
    company: 'ARES SAC',
    role: 'Gerente',
    phone: '51970239981',
    email: 'nestorjaico.1@gmail.com',
    source: 'Meta',
    sector: 'Minería',
    location: 'Lima',
    service: '',
    stage: 'Nuevo',
    priority: 'Media',
    nextAction: 'Intentar nuevo contacto y confirmar recepción de brochure',
    nextActionDate: '2026-04-17',
    viability: 'Por validar',
    notes: 'Sin respuesta todavía.'
  },
  {
    id: 'K2-008',
    contact: 'Arnold Cabrera',
    company: 'Grupo Atenas',
    role: 'Gerente general',
    phone: '51951503448',
    email: 'gerencia@grupo-atenas.com',
    source: 'Meta',
    sector: 'Servicios',
    location: 'Lima',
    service: '',
    stage: 'Nuevo',
    priority: 'Baja',
    nextAction: 'Último intento de contacto',
    nextActionDate: '2026-04-19',
    viability: 'Por validar',
    notes: 'Brochure enviado. Sin respuesta.'
  },
  {
    id: 'K2-009',
    contact: 'Gonzalo Oyarce',
    company: 'Corporación Aguilas del Sol',
    role: 'Jefe de Operaciones',
    phone: '51952232936',
    email: 'hoyarce@aguilasdelsol.com',
    source: 'Meta',
    sector: 'Minería',
    location: 'Lima',
    service: '',
    stage: 'Nuevo',
    priority: 'Media',
    nextAction: 'Primer contacto comercial',
    nextActionDate: '2026-04-17',
    viability: 'Por validar',
    notes: 'No contestó en llamada anterior.'
  },
  {
    id: 'K2-010',
    contact: 'Jaime Bautista',
    company: 'Hochschild Perú',
    role: 'Operador de planta',
    phone: '+51 972 198 182',
    email: 'jaimebautista2jb@gmail.com',
    source: 'LinkedIn',
    sector: 'Minería',
    location: 'Cusco',
    service: '',
    stage: 'Nuevo',
    priority: 'Media',
    nextAction: 'Volver a llamar y validar si es contacto útil',
    nextActionDate: '2026-04-17',
    viability: 'Por validar',
    notes: 'Aún no responde.'
  },
  {
    id: 'K2-011',
    contact: 'Juan Jose Hospina Sanabria',
    company: 'INSPECTORATE SERVICES PERU SAC',
    role: 'Jefe de Laboratorio Químico',
    phone: '+51 971 311 457',
    email: 'jhospinas19840707@gmail.com',
    source: 'LinkedIn',
    sector: 'Minería',
    location: 'Lima',
    service: '',
    stage: 'Contactado',
    priority: 'Media',
    nextAction: 'Confirmar interés y siguiente paso',
    nextActionDate: '2026-04-18',
    viability: 'Por validar',
    notes: 'Contestó, pero sin agendar todavía.'
  }
]

const stages: Stage[] = ['Nuevo', 'Contactado', 'Calificado', 'Reunión agendada', 'Propuesta enviada', 'Negociación', 'Ganado', 'Descartado']

const priorityOrder: Priority[] = ['Alta', 'Media', 'Baja']

const emptyDraft = (): Omit<Lead, 'id'> => ({
  contact: '',
  company: '',
  role: '',
  phone: '',
  email: '',
  source: '',
  sector: '',
  location: '',
  service: '',
  stage: 'Nuevo',
  priority: 'Media',
  nextAction: '',
  nextActionDate: '',
  meetingDate: '',
  viability: 'Por validar',
  notes: ''
})

function generateId(existing: Lead[]) {
  const numbers = existing
    .map((lead) => {
      const match = lead.id.match(/K2-(\d+)/)
      return match ? parseInt(match[1], 10) : 0
    })
    .filter((n) => !Number.isNaN(n))
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1
  return `K2-${String(next).padStart(3, '0')}`
}

function App() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [search, setSearch] = useState('')
  const [selectedStage, setSelectedStage] = useState<'Todos' | Stage>('Todos')
  const [selectedId, setSelectedId] = useState<string | null>(initialLeads[0]?.id ?? null)
  const [isCreating, setIsCreating] = useState(false)
  const [draft, setDraft] = useState<Omit<Lead, 'id'>>(emptyDraft())

  const selectedLead = useMemo(() => leads.find((l) => l.id === selectedId) ?? null, [leads, selectedId])

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch = `${lead.contact} ${lead.company} ${lead.role} ${lead.service} ${lead.location} ${lead.sector}`
        .toLowerCase()
        .includes(search.toLowerCase())
      const matchesStage = selectedStage === 'Todos' || lead.stage === selectedStage
      return matchesSearch && matchesStage
    })
  }, [leads, search, selectedStage])

  const summary = useMemo(() => {
    const total = leads.length
    const high = leads.filter((l) => l.priority === 'Alta').length
    const meetings = leads.filter((l) => l.stage === 'Reunión agendada').length
    const proposals = leads.filter((l) => l.stage === 'Propuesta enviada').length
    const active = leads.filter((l) => !['Ganado', 'Descartado'].includes(l.stage)).length
    const closing = leads.filter((l) => ['Propuesta enviada', 'Negociación'].includes(l.stage)).length
    return { total, high, meetings, proposals, active, closing }
  }, [leads])

  const board = useMemo(() => {
    const map: Record<Stage, Lead[]> = {
      'Nuevo': [],
      'Contactado': [],
      'Calificado': [],
      'Reunión agendada': [],
      'Propuesta enviada': [],
      'Negociación': [],
      'Ganado': [],
      'Descartado': []
    }

    filtered.forEach((lead) => map[lead.stage].push(lead))
    Object.values(map).forEach((items) => items.sort((a, b) => priorityOrder.indexOf(a.priority) - priorityOrder.indexOf(b.priority)))
    return map
  }, [filtered])

  const nextActions = useMemo(() => {
    return [...filtered]
      .filter((lead) => lead.nextActionDate)
      .sort((a, b) => (a.nextActionDate ?? '').localeCompare(b.nextActionDate ?? ''))
      .slice(0, 4)
  }, [filtered])

  const updateLead = (id: string, patch: Partial<Lead>) => {
    setLeads((prev) => prev.map((lead) => lead.id === id ? { ...lead, ...patch } : lead))
  }

  const openCreate = () => {
    setDraft(emptyDraft())
    setIsCreating(true)
  }

  const closeCreate = () => setIsCreating(false)

  const submitCreate = () => {
    if (!draft.contact.trim() || !draft.company.trim()) return
    const id = generateId(leads)
    const newLead: Lead = { id, ...draft }
    setLeads((prev) => [newLead, ...prev])
    setSelectedId(id)
    setIsCreating(false)
  }

  const deleteLead = (id: string) => {
    const lead = leads.find((l) => l.id === id)
    if (!lead) return
    const ok = window.confirm(`¿Eliminar el lead "${lead.contact}" de ${lead.company}? Esta acción no se puede deshacer.`)
    if (!ok) return
    setLeads((prev) => {
      const next = prev.filter((l) => l.id !== id)
      if (selectedId === id) {
        setSelectedId(next[0]?.id ?? null)
      }
      return next
    })
  }

  useEffect(() => {
    if (!isCreating) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCreating(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isCreating])

  return (
    <div className="page-shell">
      <header className="topbar surface">
        <div className="brand-block">
          <div className="brand-badge">K2</div>
          <div>
            <p className="eyebrow">Pipeline comercial</p>
            <h1>LeadFlow</h1>
            <p className="muted max-copy">Controla leads, reuniones, propuestas y próximos pasos en una sola vista clara y operativa.</p>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="mini-stat">
            <span>Activos</span>
            <strong>{summary.active}</strong>
          </div>
          <div className="mini-stat highlight">
            <span>En cierre</span>
            <strong>{summary.closing}</strong>
          </div>
          <button className="primary-btn" onClick={openCreate}>+ Nuevo lead</button>
        </div>
      </header>

      <section className="hero-grid">
        <div className="hero-panel surface">
          <div className="hero-copy">
            <p className="eyebrow">Resumen ejecutivo</p>
            <h2>Prioriza mejor y responde más rápido</h2>
            <p className="muted">La interfaz pone primero lo importante: leads de alta prioridad, tareas próximas, tablero por etapa y una ficha de trabajo editable.</p>
          </div>

          <div className="summary-grid">
            <SummaryCard label="Total leads" value={summary.total} tone="neutral" />
            <SummaryCard label="Alta prioridad" value={summary.high} tone="danger" />
            <SummaryCard label="Reuniones" value={summary.meetings} tone="info" />
            <SummaryCard label="Propuestas" value={summary.proposals} tone="success" />
          </div>
        </div>

        <div className="focus-panel surface">
          <div className="panel-head">
            <div>
              <p className="eyebrow">En foco</p>
              <h3>Próximas acciones</h3>
            </div>
            <span className="count-badge">{nextActions.length}</span>
          </div>

          <div className="action-list">
            {nextActions.length > 0 ? nextActions.map((lead) => (
              <button key={lead.id} className="action-item" onClick={() => setSelectedId(lead.id)}>
                <div>
                  <strong>{lead.contact}</strong>
                  <p>{lead.company}</p>
                </div>
                <div className="action-meta">
                  <span className={`pill ${lead.priority.toLowerCase()}`}>{lead.priority}</span>
                  <small>{lead.nextActionDate}</small>
                </div>
              </button>
            )) : (
              <div className="empty-column">Sin acciones próximas.</div>
            )}
          </div>
        </div>
      </section>

      <section className="workspace-grid">
        <aside className="left-rail surface">
          <div className="panel-block">
            <label>Buscar lead</label>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nombre, empresa, sector o servicio..." />
          </div>

          <div className="panel-block">
            <div className="panel-head compact">
              <h3>Filtrar etapa</h3>
              <span className="count-badge">{filtered.length}</span>
            </div>

            <div className="stage-filter-row">
              <button className={`stage-chip ${selectedStage === 'Todos' ? 'active' : ''}`} onClick={() => setSelectedStage('Todos')}>
                Todos
              </button>
              {stages.map((stage) => (
                <button
                  key={stage}
                  className={`stage-chip ${selectedStage === stage ? 'active' : ''}`}
                  onClick={() => setSelectedStage(stage)}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-block grow">
            <div className="panel-head compact">
              <h3>Leads</h3>
              <span className="count-badge">{filtered.length}</span>
            </div>

            <div className="lead-list">
              {filtered.length > 0 ? filtered.map((lead) => (
                <button
                  key={lead.id}
                  className={`lead-list-item ${selectedLead?.id === lead.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(lead.id)}
                >
                  <div className="lead-list-main">
                    <div>
                      <strong>{lead.contact || 'Sin nombre'}</strong>
                      <p>{lead.company || 'Sin empresa'}</p>
                    </div>
                    <span className="subtle-text">{lead.id}</span>
                  </div>

                  <div className="lead-list-footer">
                    <span className="soft-tag">{lead.stage}</span>
                    <span className={`pill ${lead.priority.toLowerCase()}`}>{lead.priority}</span>
                  </div>
                </button>
              )) : (
                <div className="empty-column">Ningún lead coincide con la búsqueda.</div>
              )}
            </div>
          </div>
        </aside>

        <main className="board-panel surface">
          <div className="section-title">
            <div>
              <p className="eyebrow">Vista principal</p>
              <h2>Tablero por etapa</h2>
            </div>
            <p className="muted desktop-only">Scroll horizontal en mobile/tablet para revisar todo el pipeline.</p>
          </div>

          <section className="board">
            {stages.map((stage) => (
              <div key={stage} className="column">
                <div className="column-header">
                  <div>
                    <h3>{stage}</h3>
                    <span>{getStageHint(stage)}</span>
                  </div>
                  <strong>{board[stage].length}</strong>
                </div>

                <div className="column-body">
                  {board[stage].length > 0 ? board[stage].map((lead) => (
                    <button key={lead.id} className="lead-card" onClick={() => setSelectedId(lead.id)}>
                      <div className="lead-card-top">
                        <span className="lead-id">{lead.id}</span>
                        <span className={`pill ${lead.priority.toLowerCase()}`}>{lead.priority}</span>
                      </div>
                      <strong>{lead.contact || 'Sin nombre'}</strong>
                      <p>{lead.company || 'Sin empresa'}</p>
                      <small>{lead.nextAction}</small>
                      <div className="lead-card-meta">
                        <span>{lead.service || 'Servicio por definir'}</span>
                        {lead.nextActionDate && <span className="date">{lead.nextActionDate}</span>}
                      </div>
                    </button>
                  )) : (
                    <div className="empty-column">Sin leads en esta etapa.</div>
                  )}
                </div>
              </div>
            ))}
          </section>
        </main>

        <section className="detail-panel surface">
          {selectedLead ? (
            <>
              <div className="detail-header">
                <div>
                  <p className="eyebrow">Ficha del lead · {selectedLead.id}</p>
                  <h2>{selectedLead.contact || 'Sin nombre'}</h2>
                  <p className="muted">{selectedLead.company || 'Sin empresa'} · {selectedLead.role || 'Sin cargo definido'}</p>
                </div>
                <div className="detail-badges">
                  <span className="soft-tag">{selectedLead.stage}</span>
                  <span className={`pill ${selectedLead.priority.toLowerCase()}`}>{selectedLead.priority}</span>
                </div>
              </div>

              <div className="form-grid two-up">
                <div className="panel-block">
                  <label>Contacto</label>
                  <input value={selectedLead.contact} onChange={(e) => updateLead(selectedLead.id, { contact: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Empresa</label>
                  <input value={selectedLead.company} onChange={(e) => updateLead(selectedLead.id, { company: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Cargo</label>
                  <input value={selectedLead.role} onChange={(e) => updateLead(selectedLead.id, { role: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Teléfono</label>
                  <input value={selectedLead.phone} onChange={(e) => updateLead(selectedLead.id, { phone: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Correo</label>
                  <input type="email" value={selectedLead.email} onChange={(e) => updateLead(selectedLead.id, { email: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Fuente</label>
                  <input value={selectedLead.source} onChange={(e) => updateLead(selectedLead.id, { source: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Sector</label>
                  <input value={selectedLead.sector} onChange={(e) => updateLead(selectedLead.id, { sector: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Ubicación</label>
                  <input value={selectedLead.location} onChange={(e) => updateLead(selectedLead.id, { location: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Etapa</label>
                  <select value={selectedLead.stage} onChange={(e) => updateLead(selectedLead.id, { stage: e.target.value as Stage })}>
                    {stages.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
                  </select>
                </div>
                <div className="panel-block">
                  <label>Prioridad</label>
                  <select value={selectedLead.priority} onChange={(e) => updateLead(selectedLead.id, { priority: e.target.value as Priority })}>
                    <option value="Alta">Alta</option>
                    <option value="Media">Media</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>
                <div className="panel-block">
                  <label>Viabilidad</label>
                  <select value={selectedLead.viability} onChange={(e) => updateLead(selectedLead.id, { viability: e.target.value })}>
                    <option value="Sí">Sí</option>
                    <option value="Por validar">Por validar</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className="panel-block">
                  <label>Fecha próxima acción</label>
                  <input type="date" value={selectedLead.nextActionDate || ''} onChange={(e) => updateLead(selectedLead.id, { nextActionDate: e.target.value })} />
                </div>
                <div className="panel-block">
                  <label>Fecha reunión</label>
                  <input type="date" value={selectedLead.meetingDate || ''} onChange={(e) => updateLead(selectedLead.id, { meetingDate: e.target.value })} />
                </div>
              </div>

              <div className="panel-block">
                <label>Próxima acción</label>
                <textarea value={selectedLead.nextAction} onChange={(e) => updateLead(selectedLead.id, { nextAction: e.target.value })} rows={3} />
              </div>

              <div className="panel-block">
                <label>Servicio / necesidad</label>
                <textarea value={selectedLead.service} onChange={(e) => updateLead(selectedLead.id, { service: e.target.value })} rows={3} />
              </div>

              <div className="panel-block">
                <label>Notas</label>
                <textarea value={selectedLead.notes} onChange={(e) => updateLead(selectedLead.id, { notes: e.target.value })} rows={5} />
              </div>

              <div className="detail-footer">
                <p className="muted subtle-text">Los cambios se guardan automáticamente.</p>
                <button className="danger-btn" onClick={() => deleteLead(selectedLead.id)}>Eliminar lead</button>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>No hay lead seleccionado.</p>
              <button className="primary-btn" onClick={openCreate}>+ Crear primer lead</button>
            </div>
          )}
        </section>
      </section>

      {isCreating && (
        <div className="modal-overlay" onClick={closeCreate}>
          <div className="modal-card surface" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-head">
              <div>
                <p className="eyebrow">Nuevo lead</p>
                <h2>Registrar un nuevo prospecto</h2>
                <p className="muted">Completa los datos mínimos. Puedes refinar todo después desde la ficha.</p>
              </div>
              <button className="ghost-btn" onClick={closeCreate} aria-label="Cerrar">×</button>
            </div>

            <form
              className="modal-body"
              onSubmit={(e) => {
                e.preventDefault()
                submitCreate()
              }}
            >
              <div className="form-grid two-up">
                <div className="panel-block">
                  <label>Contacto *</label>
                  <input
                    required
                    value={draft.contact}
                    onChange={(e) => setDraft((d) => ({ ...d, contact: e.target.value }))}
                    placeholder="Nombre del contacto"
                  />
                </div>
                <div className="panel-block">
                  <label>Empresa *</label>
                  <input
                    required
                    value={draft.company}
                    onChange={(e) => setDraft((d) => ({ ...d, company: e.target.value }))}
                    placeholder="Empresa"
                  />
                </div>
                <div className="panel-block">
                  <label>Cargo</label>
                  <input value={draft.role} onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))} />
                </div>
                <div className="panel-block">
                  <label>Teléfono</label>
                  <input value={draft.phone} onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))} />
                </div>
                <div className="panel-block">
                  <label>Correo</label>
                  <input type="email" value={draft.email} onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))} />
                </div>
                <div className="panel-block">
                  <label>Fuente</label>
                  <input value={draft.source} onChange={(e) => setDraft((d) => ({ ...d, source: e.target.value }))} placeholder="Meta, LinkedIn, Referido..." />
                </div>
                <div className="panel-block">
                  <label>Sector</label>
                  <input value={draft.sector} onChange={(e) => setDraft((d) => ({ ...d, sector: e.target.value }))} />
                </div>
                <div className="panel-block">
                  <label>Ubicación</label>
                  <input value={draft.location} onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))} />
                </div>
                <div className="panel-block">
                  <label>Etapa</label>
                  <select value={draft.stage} onChange={(e) => setDraft((d) => ({ ...d, stage: e.target.value as Stage }))}>
                    {stages.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
                  </select>
                </div>
                <div className="panel-block">
                  <label>Prioridad</label>
                  <select value={draft.priority} onChange={(e) => setDraft((d) => ({ ...d, priority: e.target.value as Priority }))}>
                    <option value="Alta">Alta</option>
                    <option value="Media">Media</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>
                <div className="panel-block">
                  <label>Fecha próxima acción</label>
                  <input type="date" value={draft.nextActionDate} onChange={(e) => setDraft((d) => ({ ...d, nextActionDate: e.target.value }))} />
                </div>
                <div className="panel-block">
                  <label>Viabilidad</label>
                  <select value={draft.viability} onChange={(e) => setDraft((d) => ({ ...d, viability: e.target.value }))}>
                    <option value="Sí">Sí</option>
                    <option value="Por validar">Por validar</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              <div className="panel-block">
                <label>Servicio / necesidad</label>
                <textarea
                  rows={3}
                  value={draft.service}
                  onChange={(e) => setDraft((d) => ({ ...d, service: e.target.value }))}
                />
              </div>

              <div className="panel-block">
                <label>Próxima acción</label>
                <textarea
                  rows={2}
                  value={draft.nextAction}
                  onChange={(e) => setDraft((d) => ({ ...d, nextAction: e.target.value }))}
                />
              </div>

              <div className="panel-block">
                <label>Notas</label>
                <textarea
                  rows={3}
                  value={draft.notes}
                  onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="ghost-btn wide" onClick={closeCreate}>Cancelar</button>
                <button type="submit" className="primary-btn wide">Crear lead</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function SummaryCard({ label, value, tone }: { label: string; value: number; tone: 'neutral' | 'danger' | 'info' | 'success' }) {
  return (
    <div className={`summary-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function getStageHint(stage: Stage) {
  switch (stage) {
    case 'Nuevo':
      return 'Entrada'
    case 'Contactado':
      return 'Primer toque'
    case 'Calificado':
      return 'Validado'
    case 'Reunión agendada':
      return 'Siguiente reunión'
    case 'Propuesta enviada':
      return 'Esperando feedback'
    case 'Negociación':
      return 'Cierre activo'
    case 'Ganado':
      return 'Conversión'
    case 'Descartado':
      return 'Fuera pipeline'
    default:
      return ''
  }
}

export default App
