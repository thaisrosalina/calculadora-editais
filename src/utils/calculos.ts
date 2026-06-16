import type { Rubrica, ResumoOrcamento, CategoriaRubrica, ImpostosCalculados } from '../types'

const ALIQUOTA_INSS = 0.20
const ALIQUOTA_ISS = 0.05
const ALIQUOTA_IR = 0.015

export function calcularImpostos(subtotal: number): ImpostosCalculados {
  const inss = subtotal * ALIQUOTA_INSS
  const iss = subtotal * ALIQUOTA_ISS
  const ir = subtotal * ALIQUOTA_IR
  return { inss, iss, ir, total: inss + iss + ir }
}

export function calcularResumo(rubricas: Rubrica[], bdiPercent: number): ResumoOrcamento {
  const porCategoria = {} as Record<CategoriaRubrica, number>

  let subtotal = 0
  for (const r of rubricas) {
    const total = r.valor * r.quantidade
    subtotal += total
    porCategoria[r.categoria] = (porCategoria[r.categoria] || 0) + total
  }

  const valorBdi = subtotal * (bdiPercent / 100)
  const impostos = calcularImpostos(subtotal)
  const total = subtotal + valorBdi + impostos.total

  return { subtotal, bdi: bdiPercent, valorBdi, impostos, total, porCategoria }
}

export function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
