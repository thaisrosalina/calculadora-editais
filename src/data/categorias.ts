import type { CategoriaInfo } from '../types'

export const CATEGORIAS: CategoriaInfo[] = [
  { id: 'artistico', nome: 'Artístico', cor: '#e8614d', icone: '🎭' },
  { id: 'tecnico', nome: 'Técnico', cor: '#2bbcb3', icone: '🔧' },
  { id: 'producao', nome: 'Produção', cor: '#6366f1', icone: '📋' },
  { id: 'comunicacao', nome: 'Comunicação', cor: '#f59e0b', icone: '📢' },
  { id: 'infraestrutura', nome: 'Infraestrutura', cor: '#8b5cf6', icone: '🏗️' },
  { id: 'administrativo', nome: 'Administrativo', cor: '#64748b', icone: '💼' },
  { id: 'tributos', nome: 'Tributos e Encargos', cor: '#ef4444', icone: '📊' },
]

export const CATEGORIAS_MAP = Object.fromEntries(
  CATEGORIAS.map(c => [c.id, c])
) as Record<string, CategoriaInfo>
