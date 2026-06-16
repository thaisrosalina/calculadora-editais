const BASE = 'http://localhost:3001/api'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.erro || `Erro ${res.status}`)
  }
  if (res.status === 204) return undefined as T
  return res.json()
}

export const api = {
  categorias: {
    listar: () => request<any[]>('/categorias'),
    rubricas: (id: number) => request<any[]>(`/categorias/${id}/rubricas`),
  },
  rubricas: {
    listar: (categoria?: string) =>
      request<any[]>(`/rubricas${categoria ? `?categoria=${categoria}` : ''}`),
  },
  projetos: {
    listar: () => request<any[]>('/projetos'),
    buscar: (id: number) => request<any>(`/projetos/${id}`),
    criar: (data: any) => request<any>('/projetos', { method: 'POST', body: JSON.stringify(data) }),
    atualizar: (id: number, data: any) => request<any>(`/projetos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    deletar: (id: number) => request<void>(`/projetos/${id}`, { method: 'DELETE' }),
  },
  orcamentos: {
    porProjeto: (projetoId: number) => request<any[]>(`/orcamentos/projeto/${projetoId}`),
    buscar: (id: number) => request<any>(`/orcamentos/${id}`),
    criar: (data: any) => request<any>('/orcamentos', { method: 'POST', body: JSON.stringify(data) }),
    atualizar: (id: number, data: any) => request<any>(`/orcamentos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    resumo: (id: number) => request<any>(`/orcamentos/${id}/resumo`),
    adicionarItem: (orcId: number, data: any) =>
      request<any>(`/orcamentos/${orcId}/itens`, { method: 'POST', body: JSON.stringify(data) }),
    atualizarItem: (orcId: number, itemId: number, data: any) =>
      request<any>(`/orcamentos/${orcId}/itens/${itemId}`, { method: 'PUT', body: JSON.stringify(data) }),
    removerItem: (orcId: number, itemId: number) =>
      request<void>(`/orcamentos/${orcId}/itens/${itemId}`, { method: 'DELETE' }),
  },
}
