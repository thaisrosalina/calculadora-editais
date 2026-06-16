# Calculadora de Orçamento para Editais Culturais

**Aplicação full-stack para montar orçamentos profissionais baseados nas rubricas do SALIC/Pronac.**

[![CI](https://github.com/thaisrosalina/calculadora-editais/actions/workflows/ci.yml/badge.svg)](https://github.com/thaisrosalina/calculadora-editais/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=fff)](https://typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=000)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=fff)](https://nodejs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=fff)](https://postgresql.org)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=fff)](https://docker.com)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## O Problema

Montar um orçamento para editais culturais no Brasil é complexo: são dezenas de rubricas específicas do setor (cachê, BDI, INSS, ISS, cenografia, figurino, hospedagem...), com cálculos de impostos e encargos que variam. A maioria dos produtores faz isso em planilhas genéricas, sem referência de valores ou categorias padronizadas pelo SALIC.

## A Solução

Uma aplicação full-stack com wizard de 3 etapas, banco de dados relacional e rubricas pré-configuradas baseadas na **Instrução Normativa MinC nº 1/2017** (SALIC/Pronac):

- **45 rubricas SALIC** com valores de referência do mercado cultural (Funarte, Lei Paulo Gustavo, tabelas sindicais 2024-2026)
- **6 categorias** da IN MinC: Pré-produção, Produção, Divulgação, Captação, Administrativo, Encargos
- **Alertas automáticos** quando limites SALIC são excedidos (Captação max 10%, Admin max 15%)
- **Cálculo fiscal** automático: INSS 20%, ISS 5%, IR 1,5%, BDI ajustável
- **Persistência em PostgreSQL** — projetos e orçamentos salvos no banco
- **Exportação** do orçamento completo em `.txt`

---

## Funcionalidades

### Etapa 1 — Informações do Projeto
- Nome, proponente, edital, segmento cultural, município/UF, vigência
- Campos alinhados com o formulário SALIC/Pronac

### Etapa 2 — Rubricas SALIC
- 45 rubricas pré-configuradas organizadas em 6 categorias:
  - **Pré-produção** — pesquisa, elaboração de projeto, preparação de elenco
  - **Produção / Execução** — cachês, cenografia, figurino, iluminação, som, transporte, hospedagem, alimentação, acessibilidade (Libras/audiodescrição)
  - **Divulgação** — design, assessoria de imprensa, social media, material gráfico, vídeo
  - **Captação de Recursos** — remuneração por captação (limite SALIC: 10% do total)
  - **Custos Administrativos** — contabilidade, jurídico, escritório (limite SALIC: 15% do total)
  - **Encargos e Tributos** — INSS patronal, ISS, IRRF
- Cada rubrica tem faixa de valor de referência (min/max) e referência SALIC
- Filtro por categoria, edição inline, adição de rubricas customizadas

### Etapa 3 — Resumo
- Cards de subtotal, encargos + BDI e total do projeto
- Slider de BDI ajustável (0-50%) com explicação
- Gráfico de barras por categoria com indicação de limites SALIC
- Alertas visuais quando percentuais excedem limites da IN MinC
- Detalhamento fiscal com referência legal (Lei 8.212/91, LC 116/2003, RIR/2018)
- Exportação em `.txt` com todas as informações

---

## Arquitetura

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────┐
│    Frontend      │────▶│    Backend API    │────▶│  PostgreSQL  │
│  React + TS      │     │  Express + TS     │     │     16       │
│  Tailwind + Vite │◀────│  REST JSON        │◀────│  Docker      │
│  :5173           │     │  :3001            │     │  :5433       │
└─────────────────┘     └──────────────────┘     └──────────────┘
```

### API REST

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/categorias` | Listar categorias SALIC |
| `GET` | `/api/categorias/:id/rubricas` | Rubricas por categoria |
| `GET` | `/api/rubricas?categoria=PROD` | Listar rubricas (filtro opcional) |
| `POST` | `/api/projetos` | Criar projeto |
| `GET` | `/api/projetos` | Listar projetos |
| `PUT` | `/api/projetos/:id` | Atualizar projeto |
| `DELETE` | `/api/projetos/:id` | Deletar projeto |
| `POST` | `/api/orcamentos` | Criar orçamento (versão) |
| `GET` | `/api/orcamentos/:id` | Buscar orçamento com itens |
| `PUT` | `/api/orcamentos/:id` | Atualizar BDI/status |
| `GET` | `/api/orcamentos/:id/resumo` | Resumo fiscal + alertas SALIC |
| `POST` | `/api/orcamentos/:id/itens` | Adicionar item |
| `PUT` | `/api/orcamentos/:orcId/itens/:itemId` | Editar item |
| `DELETE` | `/api/orcamentos/:orcId/itens/:itemId` | Remover item |

---

## Tech Stack

### Frontend
| Tecnologia | Uso |
|---|---|
| React 18 | UI com componentes funcionais e hooks |
| TypeScript 5 | Tipagem estática end-to-end |
| Vite 6 | Build tool e dev server com HMR |
| Tailwind CSS 4 | Estilização utility-first |

### Backend
| Tecnologia | Uso |
|---|---|
| Node.js 20+ | Runtime |
| Express 4 | Framework HTTP REST |
| TypeScript (tsx) | Tipagem + dev server com watch |
| pg (node-postgres) | Driver PostgreSQL |

### Infraestrutura
| Tecnologia | Uso |
|---|---|
| PostgreSQL 16 | Banco relacional (Docker) |
| Docker Compose | Orquestração local |
| GitHub Actions | CI (type check + build) |

---

## Banco de Dados

**2 migrações idempotentes:**

### 001 — Schema
- `categorias` — 6 categorias SALIC com limites percentuais
- `rubricas_padrao` — 45 rubricas com faixa de valores e referência SALIC
- `projetos` — dados do projeto cultural
- `orcamentos` — versões de orçamento por projeto, com BDI e status
- `itens_orcamento` — itens do orçamento com `valor_total` calculado (GENERATED ALWAYS AS)

### 002 — Seed SALIC
- Categorias baseadas na IN MinC nº 1/2017 (Art. 22-27)
- 45 rubricas com valores de referência de editais Funarte, Lei Paulo Gustavo e tabelas sindicais 2024-2026
- Cada rubrica registra a referência SALIC original

---

## Estrutura do Projeto

```
calculadora-editais/
├── docker-compose.yml           # PostgreSQL 16 Alpine
├── .env.example                 # Variáveis de ambiente
├── server/                      # Backend
│   ├── src/
│   │   ├── index.ts             # Express + CORS + rotas
│   │   ├── db/
│   │   │   ├── pool.ts          # Conexão PostgreSQL
│   │   │   ├── migrate.ts       # Sistema de migrações
│   │   │   └── migrations/
│   │   │       ├── 001-schema.sql
│   │   │       └── 002-seed-salic.sql
│   │   └── routes/
│   │       ├── categorias.ts
│   │       ├── rubricas.ts
│   │       ├── projetos.ts      # CRUD completo
│   │       └── orcamentos.ts    # CRUD + resumo fiscal + alertas
│   ├── package.json
│   └── tsconfig.json
├── src/                         # Frontend
│   ├── components/
│   │   ├── Header.tsx           # Wizard stepper
│   │   ├── EtapaInfo.tsx        # Formulário do projeto
│   │   ├── EtapaRubricas.tsx    # Seleção de rubricas SALIC
│   │   └── EtapaResumo.tsx      # Resumo fiscal + alertas
│   ├── services/api.ts          # Cliente HTTP tipado
│   ├── types/index.ts           # Interfaces TypeScript
│   ├── App.tsx
│   └── index.css
├── .github/workflows/ci.yml
├── vite.config.ts
└── package.json
```

---

## Rodando Localmente

### Pré-requisitos
- Node.js 20+
- Docker + Docker Compose

### 1. Subir o banco

```bash
docker compose up -d
```

### 2. Instalar dependências e rodar migrações

```bash
# Backend
cd server
npm install
cp ../.env.example ../.env   # ajustar se necessário
npm run migrate              # cria tabelas + seed SALIC

# Frontend
cd ..
npm install
```

### 3. Rodar

```bash
# Terminal 1 — Backend
cd server && npm run dev     # http://localhost:3001

# Terminal 2 — Frontend
npm run dev                  # http://localhost:5173
```

---

## Referências SALIC

| Referência | Uso no projeto |
|---|---|
| IN MinC nº 1/2017, Art. 22-27 | Categorias orçamentárias e limites percentuais |
| IN MinC nº 1/2017, Art. 24 | Captação de recursos: máximo 10% do custo total |
| IN MinC nº 1/2017, Art. 25 | Custos administrativos: máximo 15% do custo total |
| IN MinC nº 1/2017, Art. 18 | Acessibilidade obrigatória (Libras, audiodescrição) |
| Lei 8.212/91, Art. 22 | INSS patronal: 20% sobre serviços PF |
| LC 116/2003 | ISS: 2% a 5% conforme município |
| RIR/2018 | IRRF: 1,5% PJ / tabela progressiva PF |
| Editais Funarte 2024-2026 | Valores de referência para rubricas |
| Lei Paulo Gustavo (LC 195/2022) | Valores de referência para rubricas |

---

## Autora

**Thais Oliveira** — Desenvolvedora Web Full-Stack | Cultural Tech Strategist

Produtora cultural com 15+ anos de experiência. Construí esta ferramenta porque **montar orçamento de edital não deveria exigir uma planilha de 50 abas**.

[![GitHub](https://img.shields.io/badge/GitHub-thaisrosalina-181717?logo=github)](https://github.com/thaisrosalina)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-thaisoliveirarosalina-0A66C2?logo=linkedin&logoColor=fff)](https://www.linkedin.com/in/thaisoliveirarosalina)

---

## Licença

[MIT](LICENSE)
