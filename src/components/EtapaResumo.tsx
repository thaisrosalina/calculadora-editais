import { useState, useEffect } from 'react'
import type { Projeto, ResumoOrcamento } from '../types'
import { api } from '../services/api'

interface Props {
  projeto: Projeto
  orcamentoId: number
  onAnterior: () => void
}

const CORES: Record<string, string> = {
  PRE: '#3498db', PROD: '#e8614d', DIV: '#f39c12',
  CAP: '#9b59b6', ADM: '#7f8c8d', ENC: '#e74c3c',
}

function fmt(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function EtapaResumo({ projeto, orcamentoId, onAnterior }: Props) {
  const [resumo, setResumo] = useState<ResumoOrcamento | null>(null)
  const [bdi, setBdi] = useState(25)

  const carregarResumo = () => {
    api.orcamentos.resumo(orcamentoId).then(setResumo)
  }

  useEffect(carregarResumo, [orcamentoId])

  const atualizarBdi = async (valor: number) => {
    setBdi(valor)
    await api.orcamentos.atualizar(orcamentoId, { bdi_percentual: valor })
    carregarResumo()
  }

  if (!resumo) return <div className="text-center py-12 text-gray-400">Carregando resumo...</div>

  const maiorCat = Math.max(...resumo.por_categoria.map(c => parseFloat(String(c.subtotal)) || 0), 1)

  const exportarTexto = () => {
    let txt = `ORÇAMENTO — ${projeto.nome}\n`
    txt += `Proponente: ${projeto.proponente || '-'}\n`
    txt += `Edital: ${projeto.edital || '-'}\n`
    txt += `Município: ${projeto.municipio || '-'}/${projeto.uf || '-'}\n`
    txt += `Segmento: ${projeto.segmento || '-'}\n`
    txt += `${'='.repeat(60)}\n\n`
    txt += `RESUMO POR CATEGORIA\n${'-'.repeat(40)}\n`
    for (const cat of resumo.por_categoria) {
      txt += `${cat.nome}: ${fmt(parseFloat(String(cat.subtotal)))}\n`
    }
    txt += `\n${'='.repeat(60)}\n`
    txt += `Subtotal: ${fmt(resumo.subtotal)}\n`
    txt += `BDI (${resumo.bdi_percentual}%): ${fmt(resumo.valor_bdi)}\n`
    txt += `INSS (20%): ${fmt(resumo.inss)}\n`
    txt += `ISS (5%): ${fmt(resumo.iss)}\n`
    txt += `IR (1,5%): ${fmt(resumo.ir)}\n`
    txt += `${'='.repeat(60)}\n`
    txt += `TOTAL: ${fmt(resumo.total)}\n`
    if (resumo.alertas_salic.length > 0) {
      txt += `\nALERTAS SALIC:\n`
      resumo.alertas_salic.forEach(a => { txt += `  ⚠ ${a}\n` })
    }
    txt += `\nRef: Instrução Normativa MinC nº 1/2017\n`
    txt += `Gerado por Calculadora de Editais Culturais\n`

    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orcamento-${projeto.nome.toLowerCase().replace(/\s+/g, '-')}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Resumo do Orçamento</h2>

      {resumo.alertas_salic.length > 0 && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 mb-6">
          <h3 className="text-sm font-bold text-amber-800 mb-2">Alertas SALIC</h3>
          {resumo.alertas_salic.map((a, i) => (
            <p key={i} className="text-sm text-amber-700">⚠ {a}</p>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-sm text-gray-500 mb-1">Subtotal (rubricas)</p>
          <p className="text-2xl font-bold text-gray-900">{fmt(resumo.subtotal)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-sm text-gray-500 mb-1">Encargos + BDI</p>
          <p className="text-2xl font-bold text-[#e8614d]">{fmt(resumo.valor_bdi + resumo.impostos_total)}</p>
        </div>
        <div className="bg-[#1a5276] rounded-xl p-5 text-center">
          <p className="text-sm text-white/80 mb-1">Total do Projeto</p>
          <p className="text-2xl font-bold text-white">{fmt(resumo.total)}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          BDI — Benefícios e Despesas Indiretas
        </h3>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={0}
            max={50}
            value={bdi}
            onChange={e => atualizarBdi(parseInt(e.target.value))}
            className="flex-1 accent-[#1a5276]"
          />
          <span className="text-lg font-bold text-gray-900 w-16 text-right">{bdi}%</span>
          <span className="text-sm text-gray-500">= {fmt(resumo.valor_bdi)}</span>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Cobre administração, contingência e lucro. Editais SALIC aceitam entre 20% e 30%.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Distribuição por Categoria</h3>
          <div className="space-y-3">
            {resumo.por_categoria.map(cat => {
              const val = parseFloat(String(cat.subtotal)) || 0
              const pct = (val / maiorCat) * 100
              return (
                <div key={cat.codigo}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>
                      {cat.nome}
                      {cat.limite_percentual && (
                        <span className="text-xs text-gray-400 ml-1">(max {cat.limite_percentual}%)</span>
                      )}
                    </span>
                    <span className="font-medium">{fmt(val)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: CORES[cat.codigo] || '#ccc' }}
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
              <span className="font-medium">{fmt(resumo.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">BDI ({resumo.bdi_percentual}%)</span>
              <span className="font-medium">{fmt(resumo.valor_bdi)}</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">INSS patronal (20%)</span>
              <span className="font-medium">{fmt(resumo.inss)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">ISS (5%)</span>
              <span className="font-medium">{fmt(resumo.iss)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">IRRF (1,5%)</span>
              <span className="font-medium">{fmt(resumo.ir)}</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between font-bold text-gray-900">
              <span>TOTAL</span>
              <span>{fmt(resumo.total)}</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-4">
            Ref: Lei 8.212/91 (INSS), LC 116/2003 (ISS), RIR/2018 (IR)
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 mb-6 text-sm text-gray-600">
        <strong>{projeto.nome}</strong>
        {projeto.proponente && <> · {projeto.proponente}</>}
        {projeto.edital && <> · {projeto.edital}</>}
        {projeto.segmento && <> · {projeto.segmento}</>}
        {projeto.municipio && <> · {projeto.municipio}/{projeto.uf}</>}
      </div>

      <div className="flex flex-wrap justify-between gap-3">
        <button onClick={onAnterior} className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50">
          ← Editar rubricas
        </button>
        <button onClick={exportarTexto} className="px-6 py-2.5 bg-[#27ae60] text-white rounded-lg font-medium hover:bg-[#219a52]">
          Exportar .txt
        </button>
      </div>
    </div>
  )
}
