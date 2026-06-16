import { useState } from 'react'
import type { Rubrica, CategoriaRubrica } from '../types'
import { CATEGORIAS, CATEGORIAS_MAP } from '../data/categorias'
import { RUBRICAS_PADRAO } from '../data/rubricas-padrao'
import { formatarMoeda } from '../utils/calculos'

interface Props {
  rubricas: Rubrica[]
  onChange: (r: Rubrica[]) => void
  onAnterior: () => void
  onProximo: () => void
}

export function EtapaRubricas({ rubricas, onChange, onAnterior, onProximo }: Props) {
  const [categoriaFiltro, setCategoriaFiltro] = useState<CategoriaRubrica | 'todas'>('todas')
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false)

  const adicionarRubrica = (nome: string, categoria: CategoriaRubrica, unidade: string, valor: number) => {
    const nova: Rubrica = {
      id: crypto.randomUUID(),
      nome,
      categoria,
      valor,
      quantidade: 1,
      unidade,
    }
    onChange([...rubricas, nova])
  }

  const adicionarCustom = () => {
    adicionarRubrica('Nova rubrica', 'producao', 'serviço', 0)
  }

  const removerRubrica = (id: string) => {
    onChange(rubricas.filter(r => r.id !== id))
  }

  const atualizarRubrica = (id: string, field: keyof Rubrica, value: string | number) => {
    onChange(rubricas.map(r => r.id === id ? { ...r, [field]: value } : r))
  }

  const rubricasFiltradas = categoriaFiltro === 'todas'
    ? rubricas
    : rubricas.filter(r => r.categoria === categoriaFiltro)

  const sugestoesFiltradas = categoriaFiltro === 'todas'
    ? RUBRICAS_PADRAO
    : RUBRICAS_PADRAO.filter(r => r.categoria === categoriaFiltro)

  const subtotal = rubricas.reduce((s, r) => s + r.valor * r.quantidade, 0)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Rubricas do Orçamento</h2>
        <span className="text-sm text-gray-500">
          Subtotal: <strong className="text-gray-900">{formatarMoeda(subtotal)}</strong>
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setCategoriaFiltro('todas')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            categoriaFiltro === 'todas' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Todas
        </button>
        {CATEGORIAS.map(c => (
          <button
            key={c.id}
            onClick={() => setCategoriaFiltro(c.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              categoriaFiltro === c.id ? 'text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={categoriaFiltro === c.id ? { backgroundColor: c.cor } : undefined}
          >
            {c.icone} {c.nome}
          </button>
        ))}
      </div>

      <div className="space-y-2 mb-4">
        {rubricasFiltradas.map(r => {
          const cat = CATEGORIAS_MAP[r.categoria]
          return (
            <div key={r.id} className="bg-white rounded-lg border border-gray-200 p-4 flex flex-wrap items-center gap-3">
              <span
                className="w-2 h-8 rounded-full flex-shrink-0"
                style={{ backgroundColor: cat?.cor || '#ccc' }}
              />
              <input
                type="text"
                value={r.nome}
                onChange={e => atualizarRubrica(r.id, 'nome', e.target.value)}
                className="flex-1 min-w-[200px] px-2 py-1 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-[#e8614d] outline-none"
              />
              <select
                value={r.categoria}
                onChange={e => atualizarRubrica(r.id, 'categoria', e.target.value)}
                className="px-2 py-1 border border-gray-200 rounded text-sm bg-white"
              >
                {CATEGORIAS.map(c => (
                  <option key={c.id} value={c.id}>{c.icone} {c.nome}</option>
                ))}
              </select>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">R$</span>
                <input
                  type="number"
                  value={r.valor || ''}
                  onChange={e => atualizarRubrica(r.id, 'valor', parseFloat(e.target.value) || 0)}
                  className="w-24 px-2 py-1 border border-gray-200 rounded text-sm text-right focus:ring-1 focus:ring-[#e8614d] outline-none"
                  min={0}
                  step={100}
                />
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">×</span>
                <input
                  type="number"
                  value={r.quantidade || ''}
                  onChange={e => atualizarRubrica(r.id, 'quantidade', parseInt(e.target.value) || 0)}
                  className="w-16 px-2 py-1 border border-gray-200 rounded text-sm text-center focus:ring-1 focus:ring-[#e8614d] outline-none"
                  min={0}
                />
              </div>
              <input
                type="text"
                value={r.unidade}
                onChange={e => atualizarRubrica(r.id, 'unidade', e.target.value)}
                className="w-24 px-2 py-1 border border-gray-200 rounded text-sm text-center focus:ring-1 focus:ring-[#e8614d] outline-none"
                placeholder="unidade"
              />
              <span className="text-sm font-medium text-gray-900 w-28 text-right">
                {formatarMoeda(r.valor * r.quantidade)}
              </span>
              <button
                onClick={() => removerRubrica(r.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
                title="Remover"
              >
                ✕
              </button>
            </div>
          )
        })}
      </div>

      {rubricasFiltradas.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          Nenhuma rubrica adicionada. Use os botões abaixo para começar.
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={adicionarCustom}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          + Rubrica em branco
        </button>
        <button
          onClick={() => setMostrarSugestoes(!mostrarSugestoes)}
          className="px-4 py-2 bg-[#2bbcb3] text-white rounded-lg text-sm font-medium hover:bg-[#1fa39b] transition-colors"
        >
          {mostrarSugestoes ? 'Ocultar sugestões' : '📋 Rubricas pré-configuradas'}
        </button>
      </div>

      {mostrarSugestoes && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Clique para adicionar ao orçamento:
          </h3>
          <div className="flex flex-wrap gap-2">
            {sugestoesFiltradas.map((r, i) => {
              const cat = CATEGORIAS_MAP[r.categoria]
              return (
                <button
                  key={i}
                  onClick={() => adicionarRubrica(r.nome, r.categoria, r.unidade, r.valorSugerido)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border transition-colors hover:opacity-80"
                  style={{ borderColor: cat?.cor, color: cat?.cor }}
                >
                  {cat?.icone} {r.nome} ({formatarMoeda(r.valorSugerido)}/{r.unidade})
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={onAnterior}
          className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          ← Voltar
        </button>
        <button
          onClick={onProximo}
          disabled={rubricas.length === 0}
          className="px-6 py-2.5 bg-[#e8614d] text-white rounded-lg font-medium hover:bg-[#d44a36] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Próximo: Resumo →
        </button>
      </div>
    </div>
  )
}
