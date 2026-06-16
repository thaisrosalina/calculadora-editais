import { useState, useEffect } from 'react'
import type { Categoria, RubricaPadrao, ItemOrcamento } from '../types'
import { api } from '../services/api'

interface Props {
  orcamentoId: number
  itens: ItemOrcamento[]
  onRefresh: () => void
  onAnterior: () => void
  onProximo: () => void
}

const CORES: Record<string, string> = {
  PRE: '#3498db', PROD: '#e8614d', DIV: '#f39c12',
  CAP: '#9b59b6', ADM: '#7f8c8d', ENC: '#e74c3c',
}

function formatarMoeda(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function EtapaRubricas({ orcamentoId, itens, onRefresh, onAnterior, onProximo }: Props) {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [rubricasPadrao, setRubricasPadrao] = useState<RubricaPadrao[]>([])
  const [filtro, setFiltro] = useState<string>('todas')
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false)
  const [salvando, setSalvando] = useState<number | null>(null)

  useEffect(() => {
    api.categorias.listar().then(setCategorias).catch(() => {})
    api.rubricas.listar().then(setRubricasPadrao).catch(() => {})
  }, [])

  const adicionarDePadrao = async (rp: RubricaPadrao) => {
    await api.orcamentos.adicionarItem(orcamentoId, {
      rubrica_padrao_id: rp.id,
      categoria_id: rp.categoria_id,
      descricao: rp.nome,
      unidade: rp.unidade,
      valor_unitario: rp.valor_referencia_min,
      quantidade: 1,
    })
    onRefresh()
  }

  const adicionarVazio = async () => {
    const cat = categorias.find(c => c.codigo === 'PROD') || categorias[0]
    if (!cat) return
    await api.orcamentos.adicionarItem(orcamentoId, {
      categoria_id: cat.id,
      descricao: 'Nova rubrica',
      unidade: 'serviço',
      valor_unitario: 0,
      quantidade: 1,
    })
    onRefresh()
  }

  const atualizarItem = async (item: ItemOrcamento, field: string, value: string | number) => {
    if (!item.id) return
    setSalvando(item.id)
    await api.orcamentos.atualizarItem(orcamentoId, item.id, { [field]: value })
    setSalvando(null)
    onRefresh()
  }

  const removerItem = async (itemId: number) => {
    await api.orcamentos.removerItem(orcamentoId, itemId)
    onRefresh()
  }

  const itensFiltrados = filtro === 'todas'
    ? itens
    : itens.filter(i => i.categoria_codigo === filtro)

  const sugestoesFiltradas = filtro === 'todas'
    ? rubricasPadrao
    : rubricasPadrao.filter(r => r.categoria_codigo === filtro)

  const subtotal = itens.reduce((s, i) => s + (i.valor_total || i.quantidade * i.valor_unitario), 0)

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold text-gray-900">Rubricas do Orçamento</h2>
        <span className="text-sm text-gray-500">
          Subtotal: <strong className="text-gray-900">{formatarMoeda(subtotal)}</strong>
        </span>
      </div>
      <p className="text-xs text-gray-400 mb-4">
        Valores de referência baseados em editais Funarte, Lei Paulo Gustavo e tabela SALIC 2024-2026.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFiltro('todas')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            filtro === 'todas' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Todas
        </button>
        {categorias.map(c => (
          <button
            key={c.codigo}
            onClick={() => setFiltro(c.codigo)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filtro === c.codigo ? 'text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={filtro === c.codigo ? { backgroundColor: CORES[c.codigo] || '#666' } : undefined}
          >
            {c.nome}
            {c.limite_percentual && <span className="ml-1 opacity-70">(max {c.limite_percentual}%)</span>}
          </button>
        ))}
      </div>

      <div className="space-y-2 mb-4">
        {itensFiltrados.map(item => (
          <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-3 flex flex-wrap items-center gap-2">
            <span
              className="w-1.5 h-8 rounded-full flex-shrink-0"
              style={{ backgroundColor: CORES[item.categoria_codigo || ''] || '#ccc' }}
            />
            <input
              type="text"
              value={item.descricao}
              onChange={e => atualizarItem(item, 'descricao', e.target.value)}
              className="flex-1 min-w-[180px] px-2 py-1 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-[#1a5276] outline-none"
            />
            <select
              value={item.categoria_id}
              onChange={e => atualizarItem(item, 'categoria_id', parseInt(e.target.value))}
              className="px-2 py-1 border border-gray-200 rounded text-xs bg-white"
            >
              {categorias.map(c => (
                <option key={c.id} value={c.id}>{c.nome}</option>
              ))}
            </select>
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-400">R$</span>
              <input
                type="number"
                value={item.valor_unitario || ''}
                onChange={e => atualizarItem(item, 'valor_unitario', parseFloat(e.target.value) || 0)}
                className="w-24 px-2 py-1 border border-gray-200 rounded text-sm text-right focus:ring-1 focus:ring-[#1a5276] outline-none"
                min={0}
                step={100}
              />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-400">x</span>
              <input
                type="number"
                value={item.quantidade || ''}
                onChange={e => atualizarItem(item, 'quantidade', parseFloat(e.target.value) || 0)}
                className="w-14 px-2 py-1 border border-gray-200 rounded text-sm text-center focus:ring-1 focus:ring-[#1a5276] outline-none"
                min={0}
                step={1}
              />
            </div>
            <input
              type="text"
              value={item.unidade}
              onChange={e => atualizarItem(item, 'unidade', e.target.value)}
              className="w-20 px-2 py-1 border border-gray-200 rounded text-xs text-center focus:ring-1 focus:ring-[#1a5276] outline-none"
            />
            <span className="text-sm font-medium text-gray-900 w-28 text-right">
              {formatarMoeda(item.valor_total || item.quantidade * item.valor_unitario)}
            </span>
            {salvando === item.id && <span className="text-xs text-blue-500">...</span>}
            <button
              onClick={() => item.id && removerItem(item.id)}
              className="text-gray-300 hover:text-red-500 transition-colors text-lg"
              title="Remover"
            >
              x
            </button>
          </div>
        ))}
      </div>

      {itensFiltrados.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm">
          Nenhuma rubrica. Use as sugestões baseadas no SALIC abaixo.
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={adicionarVazio} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
          + Rubrica em branco
        </button>
        <button onClick={() => setMostrarSugestoes(!mostrarSugestoes)} className="px-4 py-2 bg-[#1a5276] text-white rounded-lg text-sm font-medium hover:bg-[#154360]">
          {mostrarSugestoes ? 'Ocultar sugestões SALIC' : 'Rubricas SALIC pré-configuradas'}
        </button>
      </div>

      {mostrarSugestoes && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Rubricas padrão SALIC — clique para adicionar:</h3>
          <p className="text-xs text-gray-400 mb-3">Valores mínimos de referência. Ajuste conforme seu projeto.</p>
          <div className="flex flex-wrap gap-2">
            {sugestoesFiltradas.map(rp => (
              <button
                key={rp.id}
                onClick={() => adicionarDePadrao(rp)}
                className="px-3 py-1.5 rounded-full text-xs font-medium border hover:opacity-80 transition-colors"
                style={{ borderColor: CORES[rp.categoria_codigo] || '#ccc', color: CORES[rp.categoria_codigo] || '#666' }}
                title={`${rp.descricao}\nRef: ${rp.referencia_salic}\nFaixa: ${formatarMoeda(rp.valor_referencia_min)} — ${formatarMoeda(rp.valor_referencia_max)}`}
              >
                {rp.nome} ({formatarMoeda(rp.valor_referencia_min)}/{rp.unidade})
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button onClick={onAnterior} className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50">
          ← Voltar
        </button>
        <button
          onClick={onProximo}
          disabled={itens.length === 0}
          className="px-6 py-2.5 bg-[#1a5276] text-white rounded-lg font-medium hover:bg-[#154360] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Ver Resumo →
        </button>
      </div>
    </div>
  )
}
