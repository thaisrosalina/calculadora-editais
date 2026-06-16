import type { Projeto } from '../types'

interface Props {
  projeto: Projeto
  onChange: (p: Projeto) => void
  onProximo: () => void
}

export function EtapaInfo({ projeto, onChange, onProximo }: Props) {
  const update = (field: keyof Projeto, value: string) => {
    onChange({ ...projeto, [field]: value })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Informações do Projeto</h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Projeto</label>
          <input
            type="text"
            value={projeto.nome}
            onChange={e => update('nome', e.target.value)}
            placeholder="Ex: Circo das Marias — Temporada 2026"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e8614d] focus:border-transparent outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Proponente</label>
          <input
            type="text"
            value={projeto.proponente}
            onChange={e => update('proponente', e.target.value)}
            placeholder="Ex: Central de Produção Cultural"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e8614d] focus:border-transparent outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Edital</label>
            <input
              type="text"
              value={projeto.edital}
              onChange={e => update('edital', e.target.value)}
              placeholder="Ex: Funarte Artes Cênicas 2026"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e8614d] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Município/UF</label>
            <input
              type="text"
              value={projeto.municipio}
              onChange={e => update('municipio', e.target.value)}
              placeholder="Ex: Belo Horizonte/MG"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e8614d] focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button
          onClick={onProximo}
          className="px-6 py-2.5 bg-[#e8614d] text-white rounded-lg font-medium hover:bg-[#d44a36] transition-colors"
        >
          Próximo: Rubricas →
        </button>
      </div>
    </div>
  )
}
