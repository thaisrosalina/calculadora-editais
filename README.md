# 🎭 Calculadora de Orçamento para Editais Culturais

**App web que ajuda produtores culturais a montar orçamentos profissionais para submissão a editais.**

[![CI](https://github.com/thaisrosalina/calculadora-editais/actions/workflows/ci.yml/badge.svg)](https://github.com/thaisrosalina/calculadora-editais/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=fff)](https://typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=000)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=fff)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=fff)](https://vite.dev)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## O Problema

Montar um orçamento para editais culturais no Brasil é complexo: são dezenas de rubricas específicas do setor (cachê, BDI, INSS, ISS, cenografia, figurino, hospedagem...), com cálculos de impostos e encargos que variam. A maioria dos produtores faz isso em planilhas genéricas, sem referência de valores ou categorias padrão.

## A Solução

Um formulário guiado em 3 etapas com:
- **Rubricas pré-configuradas** do setor cultural (30+ itens com valores de referência)
- **Cálculo automático** de INSS (20%), ISS (5%), IR (1,5%) e BDI
- **Visualização** por categoria com gráficos de proporção
- **Exportação** do orçamento em arquivo texto
- **Salvamento automático** no navegador (localStorage)

---

## Funcionalidades

### Etapa 1 — Informações do Projeto
- Nome do projeto, proponente, edital e município

### Etapa 2 — Rubricas
- 30+ rubricas pré-configuradas organizadas em 7 categorias:
  - 🎭 **Artístico** (cachê, cenografia, figurino, dramaturgia...)
  - 🔧 **Técnico** (iluminação, som, fotografia, vídeo...)
  - 📋 **Produção** (produção executiva, assistente, coordenação...)
  - 📢 **Comunicação** (design, assessoria, social media...)
  - 🏗️ **Infraestrutura** (espaço, equipamentos, transporte, alimentação...)
  - 💼 **Administrativo** (contador, jurídico, seguro...)
  - 📊 **Tributos** (calculados automaticamente)
- Adicionar rubricas personalizadas
- Filtro por categoria
- Edição inline de valores, quantidades e unidades

### Etapa 3 — Resumo
- Cards de subtotal, impostos e total
- Slider de BDI ajustável (0-50%)
- Gráfico de barras por categoria
- Detalhamento fiscal completo
- Exportação em `.txt`

---

## Tech Stack

| Tecnologia | Uso |
|---|---|
| **React 18** | UI com componentes funcionais e hooks |
| **TypeScript 5** | Tipagem estática end-to-end |
| **Vite 6** | Build tool e dev server |
| **Tailwind CSS 4** | Estilização utility-first |
| **localStorage** | Persistência no navegador |
| **GitHub Actions** | CI (type check + build) |

Zero dependências de runtime além do React.

---

## Estrutura

```
calculadora-editais/
├── src/
│   ├── components/       # Componentes React (Header, 3 etapas)
│   ├── data/             # Categorias e rubricas pré-configuradas
│   ├── hooks/            # useLocalStorage
│   ├── types/            # Tipos TypeScript
│   ├── utils/            # Cálculos de impostos e formatação
│   ├── App.tsx           # Componente raiz com wizard
│   └── index.css         # Tailwind + reset
├── .github/workflows/    # CI pipeline
├── index.html
└── package.json
```

---

## Rodando Localmente

```bash
git clone https://github.com/thaisrosalina/calculadora-editais.git
cd calculadora-editais
npm install
npm run dev
```

Acesse `http://localhost:5173`

---

## Build para Produção

```bash
npm run build
```

Os arquivos estáticos ficam em `dist/` — pode fazer deploy no Vercel, Netlify ou GitHub Pages.

---

## Autora

**Thais Oliveira** — Desenvolvedora Web Full-Stack | Cultural Tech Strategist

Produtora cultural com 15+ anos de experiência. Construí esta ferramenta porque **montar orçamento de edital não deveria exigir uma planilha de 50 abas**.

[![GitHub](https://img.shields.io/badge/GitHub-thaisrosalina-181717?logo=github)](https://github.com/thaisrosalina)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-thaisoliveirarosalina-0A66C2?logo=linkedin&logoColor=fff)](https://www.linkedin.com/in/thaisoliveirarosalina)

---

## Licença

[MIT](LICENSE)
