import type { Projeto } from '../types'

interface Props {
  projeto: Projeto
  onChange: (p: Projeto) => void
  onSalvar: () => void
  salvando: boolean
}

const UFS = ['AC','AL','AM','AP','BA','CE','DF','ES','GO','MA','MG','MS','MT','PA','PB','PE','PI','PR','RJ','RN','RO','RR','RS','SC','SE','SP','TO']
const SEGMENTOS = ['Artes Cênicas','Artes Visuais','Audiovisual','Circo','Dança','Literatura','Música','Patrimônio Cultural','Teatro','Outros']

export function EtapaInfo({ projeto, onChange, onSalvar, salvando }: Props) {
  const update = (field: keyof Projeto, value: string | number | null) => {
    onChange({ ...projeto, [field]: value })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Informações do Projeto</h2>
      <p className="text-sm text-gray-500 mb-6">Dados básicos que aparecem na planilha orçamentária do edital.</p>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nome do Projeto <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={projeto.nome}
            onChange={e => update('nome', e.target.value)}
            placeholder="Ex: Circo das Marias — Temporada 2026"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] focus:border-transparent outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Proponente</label>
          <input
            type="text"
            value={projeto.proponente}
            onChange={e => update('proponente', e.target.value)}
            placeholder="Ex: Central de Produção Cultural LTDA"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] focus:border-transparent outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Edital / Lei de Incentivo</label>
            <input
              type="text"
              value={projeto.edital}
              onChange={e => update('edital', e.target.value)}
              placeholder="Ex: Funarte Artes Cênicas 2026"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Segmento Cultural</label>
            <select
              value={projeto.segmento}
              onChange={e => update('segmento', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] bg-white outline-none"
            >
              <option value="">Selecione...</option>
              {SEGMENTOS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Município</label>
            <input
              type="text"
              value={projeto.municipio}
              onChange={e => update('municipio', e.target.value)}
              placeholder="Belo Horizonte"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">UF</label>
            <select
              value={projeto.uf}
              onChange={e => update('uf', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] bg-white outline-none"
            >
              <option value="">--</option>
              {UFS.map(uf => <option key={uf} value={uf}>{uf}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vigência (meses)</label>
            <input
              type="number"
              value={projeto.vigencia_meses ?? ''}
              onChange={e => update('vigencia_meses', e.target.value ? parseInt(e.target.value) : null)}
              placeholder="12"
              min={1}
              max={60}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] focus:border-transparent outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
          <textarea
            value={projeto.observacoes}
            onChange={e => update('observacoes', e.target.value)}
            rows={3}
            placeholder="Notas sobre o projeto, contrapartidas, etc."
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5276] focus:border-transparent outline-none resize-none"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={onSalvar}
          disabled={!projeto.nome.trim() || salvando}
          className="px-6 py-2.5 bg-[#1a5276] text-white rounded-lg font-medium hover:bg-[#154360] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {salvando ? 'Salvando...' : 'Salvar e continuar →'}
        </button>
      </div>
    </div>
  )
}
