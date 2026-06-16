import type { Etapa } from '../types'

const ETAPAS: { id: Etapa; label: string; numero: number }[] = [
  { id: 'info', label: 'Projeto', numero: 1 },
  { id: 'rubricas', label: 'Rubricas SALIC', numero: 2 },
  { id: 'resumo', label: 'Resumo', numero: 3 },
]

interface Props {
  etapaAtual: Etapa
  onEtapa: (e: Etapa) => void
  podeMudar: boolean
}

export function Header({ etapaAtual, onEtapa, podeMudar }: Props) {
  const etapaIdx = ETAPAS.findIndex(e => e.id === etapaAtual)

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-1">
          Calculadora de Orçamento para Editais Culturais
        </h1>
        <p className="text-gray-500 text-center text-sm mb-6">
          Rubricas baseadas no SALIC/Pronac — Instrução Normativa MinC nº 1/2017
        </p>
        <div className="flex items-center justify-center gap-2">
          {ETAPAS.map((etapa, i) => (
            <div key={etapa.id} className="flex items-center gap-2">
              <button
                onClick={() => podeMudar && onEtapa(etapa.id)}
                disabled={!podeMudar}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  i <= etapaIdx
                    ? 'bg-[#1a5276] text-white'
                    : 'bg-gray-100 text-gray-400'
                } ${podeMudar ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                  {etapa.numero}
                </span>
                {etapa.label}
              </button>
              {i < ETAPAS.length - 1 && (
                <div className={`w-8 h-0.5 ${i < etapaIdx ? 'bg-[#1a5276]' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
