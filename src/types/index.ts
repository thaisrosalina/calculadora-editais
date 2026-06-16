export interface Categoria {
  id: number
  codigo: string
  nome: string
  descricao: string | null
  limite_percentual: number | null
  referencia_salic: string | null
  ordem: number
}

export interface RubricaPadrao {
  id: number
  categoria_id: number
  nome: string
  unidade: string
  valor_referencia_min: number
  valor_referencia_max: number
  descricao: string | null
  referencia_salic: string | null
  categoria_codigo: string
  categoria_nome: string
}

export interface Projeto {
  id?: number
  nome: string
  proponente: string
  edital: string
  municipio: string
  uf: string
  segmento: string
  vigencia_meses: number | null
  observacoes: string
}

export interface Orcamento {
  id?: number
  projeto_id: number
  versao: number
  bdi_percentual: number
  status: string
  itens: ItemOrcamento[]
}

export interface ItemOrcamento {
  id?: number
  orcamento_id?: number
  rubrica_padrao_id: number | null
  categoria_id: number
  descricao: string
  unidade: string
  quantidade: number
  valor_unitario: number
  valor_total?: number
  justificativa: string
  categoria_codigo?: string
  categoria_nome?: string
  limite_percentual?: number | null
}

export interface ResumoOrcamento {
  subtotal: number
  bdi_percentual: number
  valor_bdi: number
  inss: number
  iss: number
  ir: number
  impostos_total: number
  total: number
  por_categoria: { codigo: string; nome: string; subtotal: number; limite_percentual: number | null }[]
  alertas_salic: string[]
}

export type Etapa = 'info' | 'rubricas' | 'resumo'
