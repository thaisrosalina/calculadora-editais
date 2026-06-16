import type { Etapa } from '../types'

const ETAPAS: { id: Etapa; label: string; numero: number }[] = [
  { id: 'info', label: 'Informações', numero: 1 },
  { id: 'rubricas', label: 'Rubricas', numero: 2 },
  { id: 'resumo', label: 'Resumo', numero: 3 },
]

interface Props {
  etapaAtual: Etapa
  onEtapa: (e: Etapa) => void
}

export function Header({ etapaAtual, onEtapa }: Props) {
  const etapaIdx = ETAPAS.findIndex(e => e.id === etapaAtual)

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-1">
          🎭 Calculadora de Orçamento para Editais Culturais
        </h1>
        <p className="text-gray-500 text-center text-sm mb-6">
          Monte seu orçamento com rubricas padrão do setor cultural brasileiro
        </p>
        <div className="flex items-center justify-center gap-2">
          {ETAPAS.map((etapa, i) => (
            <div key={etapa.id} className="flex items-center gap-2">
              <button
                onClick={() => onEtapa(etapa.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  i <= etapaIdx
                    ? 'bg-[#e8614d] text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                  {etapa.numero}
                </span>
                {etapa.label}
              </button>
              {i < ETAPAS.length - 1 && (
                <div className={`w-8 h-0.5 ${i < etapaIdx ? 'bg-[#e8614d]' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
