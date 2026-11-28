export interface AiDiagnosticResult {
  diagnostico: string
  prioridad: 'Alta' | 'Media' | 'Baja'
  tiempoEstimado: string
  recomendaciones: string[]
}

const AI_API_URL = import.meta.env.VITE_AI_API_URL || 'mock://techfix-ai'

export async function analizarFallaConIA(
  equipo: string,
  sintoma: string,
): Promise<AiDiagnosticResult> {
  if (!equipo.trim() || equipo.trim().length < 3) {
    throw new Error('Ingresa el nombre del equipo (mínimo 3 caracteres).')
  }
  if (!sintoma.trim() || sintoma.trim().length < 10) {
    throw new Error('Describe el síntoma con al menos 10 caracteres.')
  }

  await new Promise((resolve) => setTimeout(resolve, 700))

  if (sintoma.toLowerCase().includes('error') || AI_API_URL.includes('invalid')) {
    throw new Error('El servicio de IA no respondió a tiempo o devolvió un formato inválido.')
  }

  const resultado: AiDiagnosticResult = {
    diagnostico: `Posible fallo técnico detectado en ${equipo.trim()}.`,
    prioridad: sintoma.toLowerCase().includes('no enciende') ? 'Alta' : 'Media',
    tiempoEstimado: '45 - 90 minutos',
    recomendaciones: [
      'Verificar alimentación eléctrica y estado de la fuente.',
      'Ejecutar diagnóstico de hardware y memoria.',
      'Respaldar información del cliente antes de intervenir.',
    ],
  }

  if (!resultado.diagnostico || !Array.isArray(resultado.recomendaciones)) {
    throw new Error('La respuesta del proveedor de IA no cumple con el formato esperado.')
  }

  return resultado
}