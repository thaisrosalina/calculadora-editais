export interface Rubrica {
  id: string
  nome: string
  categoria: CategoriaRubrica
  valor: number
  quantidade: number
  unidade: string
  descricao?: string
}

export type CategoriaRubrica =
  | 'artistico'
  | 'tecnico'
  | 'producao'
  | 'comunicacao'
  | 'infraestrutura'
  | 'administrativo'
  | 'tributos'

export interface CategoriaInfo {
  id: CategoriaRubrica
  nome: string
  cor: string
  icone: string
}

export interface Projeto {
  nome: string
  proponente: string
  edital: string
  municipio: string
  rubricas: Rubrica[]
}

export interface ResumoOrcamento {
  subtotal: number
  bdi: number
  valorBdi: number
  impostos: ImpostosCalculados
  total: number
  porCategoria: Record<CategoriaRubrica, number>
}

export interface ImpostosCalculados {
  inss: number
  iss: number
  ir: number
  total: number
}

export type Etapa = 'info' | 'rubricas' | 'resumo'
