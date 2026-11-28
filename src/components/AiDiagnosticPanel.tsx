import { useState, type FormEvent } from 'react'
import { analizarFallaConIA, type AiDiagnosticResult } from '../services/aiService'

export default function AiDiagnosticPanel() {
  const [equipo, setEquipo] = useState('')
  const [sintoma, setSintoma] = useState('')
  const [resultado, setResultado] = useState<AiDiagnosticResult | null>(null)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setResultado(null)
    setCargando(true)

    try {
      const data = await analizarFallaConIA(equipo, sintoma)
      setResultado(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado al consultar la IA.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <section
      aria-label="Asistente de Diagnóstico IA"
      style={{
        maxWidth: '720px',
        margin: '2rem auto',
        padding: '1.25rem',
        border: '1px solid #d1d5db',
        borderRadius: '10px',
      }}
    >
      <h2>Asistente de Diagnóstico IA (TechFix v2.0 - CI/CD)</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <input
          type="text"
          placeholder="Equipo (ej. Laptop Lenovo ThinkPad)"
          value={equipo}
          onChange={(e) => setEquipo(e.target.value)}
        />
        <textarea
          rows={3}
          placeholder="Describe la falla (escribe 'error' para probar fallo controlado)"
          value={sintoma}
          onChange={(e) => setSintoma(e.target.value)}
        />
        <button type="submit" disabled={cargando}>
          {cargando ? 'Analizando con IA...' : 'Analizar falla con IA'}
        </button>
      </form>

      {error && (
        <div role="alert" style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '6px' }}>
          <strong>Error controlado:</strong> {error}
        </div>
      )}

      {resultado && (
        <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#ecfdf5', color: '#065f46', borderRadius: '6px' }}>
          <p><strong>Diagnóstico:</strong> {resultado.diagnostico}</p>
          <p><strong>Prioridad:</strong> {resultado.prioridad} | <strong>Tiempo estimado:</strong> {resultado.tiempoEstimado}</p>
          <ul>
            {resultado.recomendaciones.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}
    </section>
  )
}