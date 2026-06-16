import { useState } from 'react'
import type { Etapa, Projeto, Rubrica } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { Header } from './components/Header'
import { EtapaInfo } from './components/EtapaInfo'
import { EtapaRubricas } from './components/EtapaRubricas'
import { EtapaResumo } from './components/EtapaResumo'

function App() {
  const [etapa, setEtapa] = useState<Etapa>('info')
  const [projeto, setProjeto] = useLocalStorage<Projeto>('calc-projeto', {
    nome: '',
    proponente: '',
    edital: '',
    municipio: '',
    rubricas: [],
  })
  const [rubricas, setRubricas] = useLocalStorage<Rubrica[]>('calc-rubricas', [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header etapaAtual={etapa} onEtapa={setEtapa} />
      <main className="px-4 py-8">
        {etapa === 'info' && (
          <EtapaInfo
            projeto={projeto}
            onChange={setProjeto}
            onProximo={() => setEtapa('rubricas')}
          />
        )}
        {etapa === 'rubricas' && (
          <EtapaRubricas
            rubricas={rubricas}
            onChange={setRubricas}
            onAnterior={() => setEtapa('info')}
            onProximo={() => setEtapa('resumo')}
          />
        )}
        {etapa === 'resumo' && (
          <EtapaResumo
            projeto={projeto}
            rubricas={rubricas}
            onAnterior={() => setEtapa('rubricas')}
          />
        )}
      </main>
      <footer className="text-center py-6 text-xs text-gray-400 border-t border-gray-200">
        Calculadora de Orçamento para Editais Culturais · Feito com React + TypeScript
      </footer>
    </div>
  )
}

export default App
