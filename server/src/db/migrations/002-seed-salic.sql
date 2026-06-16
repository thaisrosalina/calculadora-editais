-- Categorias baseadas nas etapas orçamentárias do SALIC/Pronac
-- Ref: Instrução Normativa MinC nº 1/2017, Art. 22-27

INSERT INTO categorias (codigo, nome, descricao, limite_percentual, referencia_salic, ordem) VALUES
  ('PRE',  'Pré-produção',         'Despesas de planejamento, pesquisa e preparação do projeto', NULL, 'SALIC Etapa 1 - Pré-produção', 1),
  ('PROD', 'Produção / Execução',  'Despesas diretas de realização artística e técnica', NULL, 'SALIC Etapa 2 - Produção/Execução', 2),
  ('DIV',  'Divulgação',           'Despesas de comunicação, marketing e comercialização', NULL, 'SALIC Etapa 3 - Divulgação/Comercialização', 3),
  ('CAP',  'Captação de Recursos', 'Remuneração por serviços de captação junto a patrocinadores', 10.00, 'SALIC - Art. 24 IN 1/2017: máximo 10% do custo total', 4),
  ('ADM',  'Custos Administrativos', 'Despesas de gestão, contabilidade, jurídico e escritório', 15.00, 'SALIC - Art. 25 IN 1/2017: máximo 15% do custo total', 5),
  ('ENC',  'Encargos e Tributos',  'INSS patronal, ISS, IR e outros encargos obrigatórios', NULL, 'Legislação tributária federal e municipal', 6)
ON CONFLICT (codigo) DO NOTHING;

-- Rubricas padrão com valores de referência do mercado cultural brasileiro (2024-2026)
-- Fontes: editais Funarte, Lei Paulo Gustavo, SALIC/Pronac, tabelas sindicais

-- PRÉ-PRODUÇÃO
INSERT INTO rubricas_padrao (categoria_id, nome, unidade, valor_referencia_min, valor_referencia_max, descricao, referencia_salic) VALUES
  ((SELECT id FROM categorias WHERE codigo='PRE'), 'Pesquisa e curadoria', 'mês', 2000, 5000, 'Pesquisa de conteúdo, levantamento histórico, curadoria artística', 'SALIC: Pesquisa de conteúdo'),
  ((SELECT id FROM categorias WHERE codigo='PRE'), 'Elaboração de projeto', 'serviço', 2000, 8000, 'Redação do projeto cultural para submissão a edital', 'SALIC: Elaboração de projeto'),
  ((SELECT id FROM categorias WHERE codigo='PRE'), 'Preparação de elenco', 'mês', 1500, 4000, 'Ensaios, oficinas preparatórias, treinamento do elenco', 'SALIC: Preparação/ensaio'),
  ((SELECT id FROM categorias WHERE codigo='PRE'), 'Direção artística (pré)', 'mês', 3000, 8000, 'Direção durante fase de concepção e ensaios', 'SALIC: Direção artística');

-- PRODUÇÃO / EXECUÇÃO
INSERT INTO rubricas_padrao (categoria_id, nome, unidade, valor_referencia_min, valor_referencia_max, descricao, referencia_salic) VALUES
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Cachê artístico — direção', 'mês', 4000, 12000, 'Remuneração do(a) diretor(a) artístico(a)', 'SALIC: Cachê — Direção'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Cachê artístico — elenco principal', 'apresentação', 800, 3000, 'Remuneração por apresentação dos artistas principais', 'SALIC: Cachê — Elenco'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Cachê artístico — elenco de apoio', 'apresentação', 400, 1500, 'Remuneração de artistas coadjuvantes ou corpo de apoio', 'SALIC: Cachê — Elenco'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Cachê músico / DJ', 'apresentação', 600, 3000, 'Remuneração de músicos ao vivo', 'SALIC: Cachê — Músico'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Cenografia', 'serviço', 3000, 15000, 'Projeto e execução cenográfica', 'SALIC: Cenografia'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Figurino', 'serviço', 2000, 10000, 'Criação, confecção ou aluguel de figurinos', 'SALIC: Figurino'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Iluminação — projeto', 'serviço', 2000, 8000, 'Criação do projeto de iluminação cênica', 'SALIC: Iluminação'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Sonoplastia / trilha sonora', 'serviço', 2000, 8000, 'Criação sonora, trilha original ou seleção musical', 'SALIC: Sonoplastia'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Operador de som', 'diária', 250, 600, 'Operação técnica de som durante eventos/apresentações', 'SALIC: Operação técnica'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Operador de luz', 'diária', 250, 600, 'Operação técnica de iluminação', 'SALIC: Operação técnica'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Técnico de palco / cenotécnico', 'diária', 200, 500, 'Montagem, operação e desmontagem de palco e cenário', 'SALIC: Cenotécnica'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Direção de produção', 'mês', 3000, 8000, 'Coordenação geral da produção', 'SALIC: Direção de produção'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Produção executiva', 'mês', 2500, 6000, 'Gestão operacional e logística do projeto', 'SALIC: Produção executiva'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Assistente de produção', 'mês', 1500, 3000, 'Apoio operacional à equipe de produção', 'SALIC: Assistente de produção'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Registro fotográfico', 'diária', 500, 1500, 'Cobertura fotográfica profissional', 'SALIC: Documentação/registro'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Registro audiovisual', 'serviço', 3000, 15000, 'Captação, edição e finalização de vídeo', 'SALIC: Documentação/registro'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Transporte local', 'diária', 100, 400, 'Deslocamento de equipe e material na cidade', 'SALIC: Transporte'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Passagens aéreas/terrestres', 'trecho', 200, 2500, 'Deslocamento interestadual ou intermunicipal', 'SALIC: Transporte/deslocamento'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Hospedagem', 'diária', 150, 400, 'Pernoite de equipe em deslocamento', 'SALIC: Hospedagem'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Alimentação', 'dia/pessoa', 40, 100, 'Refeições da equipe durante produção', 'SALIC: Alimentação'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Aluguel de espaço / teatro', 'diária', 500, 5000, 'Locação de espaço para ensaio, apresentação ou exposição', 'SALIC: Locação de espaço'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Aluguel de equipamentos', 'diária', 500, 3000, 'Locação de som, luz, projeção, estrutura', 'SALIC: Locação de equipamentos'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Acessibilidade (Libras / audiodescrição)', 'apresentação', 500, 2000, 'Intérprete de Libras, audiodescrição, legendagem', 'SALIC: Acessibilidade — IN 1/2017 Art. 18'),
  ((SELECT id FROM categorias WHERE codigo='PROD'), 'Seguro de equipe e equipamento', 'serviço', 500, 2000, 'Seguro contra acidentes e danos a equipamentos', 'SALIC: Seguros');

-- DIVULGAÇÃO
INSERT INTO rubricas_padrao (categoria_id, nome, unidade, valor_referencia_min, valor_referencia_max, descricao, referencia_salic) VALUES
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Design gráfico', 'serviço', 1500, 5000, 'Identidade visual, cartaz, banner, material digital', 'SALIC: Criação/design'),
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Assessoria de imprensa', 'mês', 2000, 5000, 'Relacionamento com mídia, releases, clipping', 'SALIC: Assessoria de comunicação'),
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Social media / mídia digital', 'mês', 1500, 4000, 'Gestão de redes sociais, conteúdo digital', 'SALIC: Divulgação digital'),
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Material gráfico (impressão)', 'lote', 800, 3000, 'Impressão de cartazes, flyers, catálogos, banners', 'SALIC: Material gráfico'),
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Vídeo promocional / teaser', 'serviço', 2000, 8000, 'Produção de vídeo para divulgação', 'SALIC: Divulgação audiovisual'),
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Fotografia para divulgação', 'serviço', 800, 2500, 'Ensaio fotográfico promocional', 'SALIC: Divulgação'),
  ((SELECT id FROM categorias WHERE codigo='DIV'), 'Mídia paga (impulsionamento)', 'campanha', 500, 3000, 'Anúncios em redes sociais e Google', 'Não SALIC — prática de mercado');

-- CAPTAÇÃO DE RECURSOS (max 10% do total)
INSERT INTO rubricas_padrao (categoria_id, nome, unidade, valor_referencia_min, valor_referencia_max, descricao, referencia_salic) VALUES
  ((SELECT id FROM categorias WHERE codigo='CAP'), 'Captação de recursos (PJ)', 'serviço', 5000, 30000, 'Empresa ou profissional para prospectar patrocínio. Máximo 10% do custo total do projeto', 'SALIC - Art. 24 IN 1/2017');

-- CUSTOS ADMINISTRATIVOS (max 15% do total)
INSERT INTO rubricas_padrao (categoria_id, nome, unidade, valor_referencia_min, valor_referencia_max, descricao, referencia_salic) VALUES
  ((SELECT id FROM categorias WHERE codigo='ADM'), 'Contabilidade / prestação de contas', 'mês', 1000, 3000, 'Serviços contábeis e elaboração de prestação de contas', 'SALIC: Custos administrativos'),
  ((SELECT id FROM categorias WHERE codigo='ADM'), 'Assessoria jurídica', 'serviço', 1500, 5000, 'Contratos, pareceres, regularidade fiscal', 'SALIC: Custos administrativos'),
  ((SELECT id FROM categorias WHERE codigo='ADM'), 'Aluguel de sala / escritório', 'mês', 500, 2000, 'Espaço administrativo do projeto', 'SALIC: Custos administrativos'),
  ((SELECT id FROM categorias WHERE codigo='ADM'), 'Material de escritório', 'lote', 200, 500, 'Papelaria, impressões, insumos administrativos', 'SALIC: Custos administrativos'),
  ((SELECT id FROM categorias WHERE codigo='ADM'), 'Telefone / internet', 'mês', 100, 300, 'Comunicação administrativa do projeto', 'SALIC: Custos administrativos'),
  ((SELECT id FROM categorias WHERE codigo='ADM'), 'Taxa de administração bancária', 'serviço', 100, 500, 'Tarifas de conta corrente do projeto', 'SALIC: Custos administrativos');

-- ENCARGOS E TRIBUTOS
INSERT INTO rubricas_padrao (categoria_id, nome, unidade, valor_referencia_min, valor_referencia_max, descricao, referencia_salic) VALUES
  ((SELECT id FROM categorias WHERE codigo='ENC'), 'INSS patronal (20%)', 'percentual', 20, 20, 'Contribuição previdenciária patronal sobre serviços PF — 20% sobre cachês PF', 'Lei 8.212/91 Art. 22'),
  ((SELECT id FROM categorias WHERE codigo='ENC'), 'ISS (2% a 5%)', 'percentual', 2, 5, 'Imposto sobre serviços — alíquota varia por município', 'LC 116/2003'),
  ((SELECT id FROM categorias WHERE codigo='ENC'), 'IRRF (1,5% PJ / tabela PF)', 'percentual', 1.5, 27.5, 'Imposto de renda retido na fonte', 'RIR/2018');
