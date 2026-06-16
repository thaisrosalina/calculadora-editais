-- Categorias SALIC: baseadas na Instrução Normativa MinC nº 1/2017
-- Etapas orçamentárias conforme Pronac

CREATE TABLE IF NOT EXISTS categorias (
  id SERIAL PRIMARY KEY,
  codigo VARCHAR(5) NOT NULL UNIQUE,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT,
  limite_percentual NUMERIC(5,2),
  referencia_salic TEXT,
  ordem INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS rubricas_padrao (
  id SERIAL PRIMARY KEY,
  categoria_id INT NOT NULL REFERENCES categorias(id),
  nome VARCHAR(200) NOT NULL,
  unidade VARCHAR(50) NOT NULL,
  valor_referencia_min NUMERIC(12,2),
  valor_referencia_max NUMERIC(12,2),
  descricao TEXT,
  referencia_salic TEXT,
  ativo BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS projetos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(300) NOT NULL,
  proponente VARCHAR(300),
  edital VARCHAR(300),
  municipio VARCHAR(200),
  uf CHAR(2),
  segmento VARCHAR(100),
  vigencia_meses INT,
  observacoes TEXT,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orcamentos (
  id SERIAL PRIMARY KEY,
  projeto_id INT NOT NULL REFERENCES projetos(id) ON DELETE CASCADE,
  versao INT NOT NULL DEFAULT 1,
  bdi_percentual NUMERIC(5,2) NOT NULL DEFAULT 25.00,
  status VARCHAR(20) NOT NULL DEFAULT 'rascunho',
  criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(projeto_id, versao)
);

CREATE TABLE IF NOT EXISTS itens_orcamento (
  id SERIAL PRIMARY KEY,
  orcamento_id INT NOT NULL REFERENCES orcamentos(id) ON DELETE CASCADE,
  rubrica_padrao_id INT REFERENCES rubricas_padrao(id),
  categoria_id INT NOT NULL REFERENCES categorias(id),
  descricao VARCHAR(300) NOT NULL,
  unidade VARCHAR(50) NOT NULL,
  quantidade NUMERIC(10,2) NOT NULL DEFAULT 1,
  valor_unitario NUMERIC(12,2) NOT NULL DEFAULT 0,
  valor_total NUMERIC(14,2) GENERATED ALWAYS AS (quantidade * valor_unitario) STORED,
  justificativa TEXT,
  ordem INT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_itens_orcamento_orcamento ON itens_orcamento(orcamento_id);
CREATE INDEX IF NOT EXISTS idx_orcamentos_projeto ON orcamentos(projeto_id);
