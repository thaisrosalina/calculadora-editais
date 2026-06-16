import { useState } from 'react'
import type { Rubrica, Projeto } from '../types'
import { CATEGORIAS_MAP } from '../data/categorias'
import { calcularResumo, formatarMoeda } from '../utils/calculos'

interface Props {
  projeto: Projeto
  rubricas: Rubrica[]
  onAnterior: () => void
}

export function EtapaResumo({ projeto, rubricas, onAnterior }: Props) {
  const [bdi, setBdi] = useState(25)
  const resumo = calcularResumo(rubricas, bdi)

  const categorias = Object.entries(resumo.porCategoria)
    .sort(([, a], [, b]) => b - a)

  const maiorCategoria = categorias[0]?.[1] || 1

  const exportarTexto = () => {
    let txt = `ORÇAMENTO — ${projeto.nome || 'Sem nome'}\n`
    txt += `Proponente: ${projeto.proponente || '-'}\n`
    txt += `Edital: ${projeto.edital || '-'}\n`
    txt += `Município: ${projeto.municipio || '-'}\n`
    txt += `${'='.repeat(60)}\n\n`

    txt += `RUBRICAS\n${'-'.repeat(40)}\n`
    for (const r of rubricas) {
      txt += `${r.nome} | ${r.quantidade}× ${formatarMoeda(r.valor)}/${r.unidade} = ${formatarMoeda(r.valor * r.quantidade)}\n`
    }

    txt += `\n${'='.repeat(60)}\n`
    txt += `Subtotal: ${formatarMoeda(resumo.subtotal)}\n`
    txt += `BDI (${bdi}%): ${formatarMoeda(resumo.valorBdi)}\n`
    txt += `INSS (20%): ${formatarMoeda(resumo.impostos.inss)}\n`
    txt += `ISS (5%): ${formatarMoeda(resumo.impostos.iss)}\n`
    txt += `IR (1,5%): ${formatarMoeda(resumo.impostos.ir)}\n`
    txt += `${'='.repeat(60)}\n`
    txt += `TOTAL: ${formatarMoeda(resumo.total)}\n`
    txt += `\nGerado por Calculadora de Editais Culturais`

    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orcamento-${(projeto.nome || 'projeto').toLowerCase().replace(/\s+/g, '-')}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Resumo do Orçamento</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-sm text-gray-500 mb-1">Subtotal</p>
          <p className="text-2xl font-bold text-gray-900">{formatarMoeda(resumo.subtotal)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-sm text-gray-500 mb-1">Impostos + BDI</p>
          <p className="text-2xl font-bold text-[#e8614d]">
            {formatarMoeda(resumo.valorBdi + resumo.impostos.total)}
          </p>
        </div>
        <div className="bg-[#e8614d] rounded-xl p-5 text-center">
          <p className="text-sm text-white/80 mb-1">Total do Projeto</p>
          <p className="text-2xl font-bold text-white">{formatarMoeda(resumo.total)}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">BDI (Benefícios e Despesas Indiretas)</h3>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={0}
            max={50}
            value={bdi}
            onChange={e => setBdi(parseInt(e.target.value))}
            className="flex-1 accent-[#e8614d]"
          />
          <span className="text-lg font-bold text-gray-900 w-16 text-right">{bdi}%</span>
          <span className="text-sm text-gray-500">= {formatarMoeda(resumo.valorBdi)}</span>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          O BDI cobre despesas indiretas como administração, contingência e lucro. Editais culturais geralmente aceitam entre 20% e 30%.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Por Categoria</h3>
          <div className="space-y-3">
            {categorias.map(([catId, valor]) => {
              const cat = CATEGORIAS_MAP[catId]
              const pct = (valor / maiorCategoria) * 100
              return (
                <div key={catId}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{cat?.icone} {cat?.nome || catId}</span>
                    <span className="font-medium">{formatarMoeda(valor)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: cat?.cor || '#ccc' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Detalhamento Fiscal</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal das rubricas</span>
              <span className="font-medium">{formatarMoeda(resumo.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">BDI ({bdi}%)</span>
              <span className="font-medium">{formatarMoeda(resumo.valorBdi)}</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">INSS (20%)</span>
              <span className="font-medium">{formatarMoeda(resumo.impostos.inss)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">ISS (5%)</span>
              <span className="font-medium">{formatarMoeda(resumo.impostos.iss)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">IR (1,5%)</span>
              <span className="font-medium">{formatarMoeda(resumo.impostos.ir)}</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-sm font-bold text-gray-900">
              <span>TOTAL</span>
              <span>{formatarMoeda(resumo.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {projeto.nome && (
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 mb-6 text-sm text-gray-600">
          <strong>{projeto.nome}</strong>
          {projeto.proponente && <> · {projeto.proponente}</>}
          {projeto.edital && <> · {projeto.edital}</>}
          {projeto.municipio && <> · {projeto.municipio}</>}
        </div>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        <button
          onClick={onAnterior}
          className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          ← Voltar
        </button>
        <button
          onClick={exportarTexto}
          className="px-6 py-2.5 bg-[#2bbcb3] text-white rounded-lg font-medium hover:bg-[#1fa39b] transition-colors"
        >
          📥 Exportar .txt
        </button>
      </div>
    </div>
  )
}
