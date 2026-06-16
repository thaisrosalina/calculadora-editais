import { useState, useEffect } from 'react'
import type { Etapa, Projeto, ItemOrcamento } from './types'
import { api } from './services/api'
import { Header } from './components/Header'
import { EtapaInfo } from './components/EtapaInfo'
import { EtapaRubricas } from './components/EtapaRubricas'
import { EtapaResumo } from './components/EtapaResumo'

const PROJETO_VAZIO: Projeto = {
  nome: '', proponente: '', edital: '', municipio: '', uf: '', segmento: '', vigencia_meses: null, observacoes: '',
}

function App() {
  const [etapa, setEtapa] = useState<Etapa>('info')
  const [projeto, setProjeto] = useState<Projeto>(PROJETO_VAZIO)
  const [orcamentoId, setOrcamentoId] = useState<number | null>(null)
  const [itens, setItens] = useState<ItemOrcamento[]>([])
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  async function carregarItens(orcId: number) {
    try {
      const orc = await api.orcamentos.buscar(orcId)
      setItens(orc.itens || [])
    } catch {
      setItens([])
    }
  }

  const refreshItens = () => {
    if (orcamentoId) carregarItens(orcamentoId)
  }

  useEffect(() => {
    if (orcamentoId && etapa === 'rubricas') {
      carregarItens(orcamentoId)
    }
  }, [orcamentoId, etapa])

  const salvarProjeto = async () => {
    setSalvando(true)
    setErro(null)
    try {
      let proj: Projeto
      if (projeto.id) {
        proj = await api.projetos.atualizar(projeto.id, projeto)
      } else {
        proj = await api.projetos.criar(projeto)
      }
      setProjeto(proj)

      let orcId = orcamentoId
      if (!orcId) {
        const orc = await api.orcamentos.criar({ projeto_id: proj.id })
        orcId = orc.id
        setOrcamentoId(orcId)
      }

      await carregarItens(orcId!)
      setEtapa('rubricas')
    } catch (err: any) {
      setErro(err.message || 'Erro ao salvar. Verifique se o backend está rodando (porta 3001).')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header etapaAtual={etapa} onEtapa={setEtapa} podeMudar={!!orcamentoId} />

      {erro && (
        <div className="max-w-2xl mx-auto mt-4 px-4">
          <div className="bg-red-50 border border-red-300 text-red-700 text-sm rounded-lg p-3 flex justify-between">
            <span>{erro}</span>
            <button onClick={() => setErro(null)} className="font-bold">x</button>
          </div>
        </div>
      )}

      <main className="px-4 py-8">
        {etapa === 'info' && (
          <EtapaInfo
            projeto={projeto}
            onChange={setProjeto}
            onSalvar={salvarProjeto}
            salvando={salvando}
          />
        )}
        {etapa === 'rubricas' && orcamentoId && (
          <EtapaRubricas
            orcamentoId={orcamentoId}
            itens={itens}
            onRefresh={refreshItens}
            onAnterior={() => setEtapa('info')}
            onProximo={() => setEtapa('resumo')}
          />
        )}
        {etapa === 'resumo' && orcamentoId && (
          <EtapaResumo
            projeto={projeto}
            orcamentoId={orcamentoId}
            onAnterior={() => { refreshItens(); setEtapa('rubricas') }}
          />
        )}
      </main>

      <footer className="text-center py-6 text-xs text-gray-400 border-t border-gray-200">
        Calculadora de Orçamento para Editais Culturais · Ref: SALIC/Pronac — IN MinC nº 1/2017
      </footer>
    </div>
  )
}

export default App
