import type { CategoriaRubrica } from '../types'

interface RubricaPadrao {
  nome: string
  categoria: CategoriaRubrica
  unidade: string
  valorSugerido: number
}

export const RUBRICAS_PADRAO: RubricaPadrao[] = [
  // Artístico
  { nome: 'Cachê artístico (direção)', categoria: 'artistico', unidade: 'mês', valorSugerido: 5000 },
  { nome: 'Cachê artístico (elenco)', categoria: 'artistico', unidade: 'apresentação', valorSugerido: 1500 },
  { nome: 'Cachê músico', categoria: 'artistico', unidade: 'apresentação', valorSugerido: 1200 },
  { nome: 'Preparação corporal', categoria: 'artistico', unidade: 'mês', valorSugerido: 2500 },
  { nome: 'Dramaturgia', categoria: 'artistico', unidade: 'serviço', valorSugerido: 4000 },
  { nome: 'Cenografia', categoria: 'artistico', unidade: 'serviço', valorSugerido: 8000 },
  { nome: 'Figurino', categoria: 'artistico', unidade: 'serviço', valorSugerido: 5000 },

  // Técnico
  { nome: 'Iluminação', categoria: 'tecnico', unidade: 'serviço', valorSugerido: 4000 },
  { nome: 'Sonoplastia', categoria: 'tecnico', unidade: 'serviço', valorSugerido: 3500 },
  { nome: 'Operador de som', categoria: 'tecnico', unidade: 'diária', valorSugerido: 350 },
  { nome: 'Operador de luz', categoria: 'tecnico', unidade: 'diária', valorSugerido: 350 },
  { nome: 'Técnico de palco', categoria: 'tecnico', unidade: 'diária', valorSugerido: 300 },
  { nome: 'Registro audiovisual', categoria: 'tecnico', unidade: 'serviço', valorSugerido: 6000 },
  { nome: 'Fotografia', categoria: 'tecnico', unidade: 'diária', valorSugerido: 800 },

  // Produção
  { nome: 'Produção executiva', categoria: 'producao', unidade: 'mês', valorSugerido: 4000 },
  { nome: 'Assistente de produção', categoria: 'producao', unidade: 'mês', valorSugerido: 2000 },
  { nome: 'Produção local', categoria: 'producao', unidade: 'diária', valorSugerido: 500 },
  { nome: 'Coordenação geral', categoria: 'producao', unidade: 'mês', valorSugerido: 5000 },

  // Comunicação
  { nome: 'Design gráfico', categoria: 'comunicacao', unidade: 'serviço', valorSugerido: 3000 },
  { nome: 'Assessoria de imprensa', categoria: 'comunicacao', unidade: 'mês', valorSugerido: 3000 },
  { nome: 'Social media', categoria: 'comunicacao', unidade: 'mês', valorSugerido: 2500 },
  { nome: 'Material gráfico (impressão)', categoria: 'comunicacao', unidade: 'lote', valorSugerido: 1500 },
  { nome: 'Vídeo promocional', categoria: 'comunicacao', unidade: 'serviço', valorSugerido: 4000 },

  // Infraestrutura
  { nome: 'Aluguel de espaço', categoria: 'infraestrutura', unidade: 'diária', valorSugerido: 1500 },
  { nome: 'Aluguel de equipamentos', categoria: 'infraestrutura', unidade: 'diária', valorSugerido: 2000 },
  { nome: 'Transporte', categoria: 'infraestrutura', unidade: 'trecho', valorSugerido: 500 },
  { nome: 'Alimentação', categoria: 'infraestrutura', unidade: 'dia/pessoa', valorSugerido: 60 },
  { nome: 'Hospedagem', categoria: 'infraestrutura', unidade: 'diária', valorSugerido: 200 },

  // Administrativo
  { nome: 'Contador', categoria: 'administrativo', unidade: 'mês', valorSugerido: 1500 },
  { nome: 'Assessoria jurídica', categoria: 'administrativo', unidade: 'serviço', valorSugerido: 2000 },
  { nome: 'Material de escritório', categoria: 'administrativo', unidade: 'lote', valorSugerido: 300 },
  { nome: 'Seguro', categoria: 'administrativo', unidade: 'serviço', valorSugerido: 800 },
]
