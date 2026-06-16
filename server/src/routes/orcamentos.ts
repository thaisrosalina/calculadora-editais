import { Router } from 'express'
import pool from '../db/pool.js'

const router = Router()

router.get('/projeto/:projetoId', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM orcamentos WHERE projeto_id = $1 ORDER BY versao DESC',
    [req.params.projetoId]
  )
  res.json(rows)
})

router.post('/', async (req, res) => {
  const { projeto_id, bdi_percentual } = req.body
  if (!projeto_id) return res.status(400).json({ erro: 'projeto_id é obrigatório' })

  const versaoResult = await pool.query(
    'SELECT COALESCE(MAX(versao), 0) + 1 as proxima FROM orcamentos WHERE projeto_id = $1',
    [projeto_id]
  )
  const versao = versaoResult.rows[0].proxima

  const { rows } = await pool.query(
    `INSERT INTO orcamentos (projeto_id, versao, bdi_percentual)
     VALUES ($1, $2, $3) RETURNING *`,
    [projeto_id, versao, bdi_percentual || 25]
  )
  res.status(201).json(rows[0])
})

router.get('/:id', async (req, res) => {
  const orc = await pool.query('SELECT * FROM orcamentos WHERE id = $1', [req.params.id])
  if (orc.rows.length === 0) return res.status(404).json({ erro: 'Orçamento não encontrado' })

  const itens = await pool.query(
    `SELECT i.*, c.codigo as categoria_codigo, c.nome as categoria_nome, c.limite_percentual
     FROM itens_orcamento i
     JOIN categorias c ON i.categoria_id = c.id
     WHERE i.orcamento_id = $1
     ORDER BY c.ordem, i.ordem, i.id`,
    [req.params.id]
  )

  res.json({ ...orc.rows[0], itens: itens.rows })
})

router.put('/:id', async (req, res) => {
  const { bdi_percentual, status } = req.body
  const { rows } = await pool.query(
    `UPDATE orcamentos SET bdi_percentual = COALESCE($1, bdi_percentual),
     status = COALESCE($2, status), atualizado_em = NOW()
     WHERE id = $3 RETURNING *`,
    [bdi_percentual, status, req.params.id]
  )
  if (rows.length === 0) return res.status(404).json({ erro: 'Orçamento não encontrado' })
  res.json(rows[0])
})

router.post('/:id/itens', async (req, res) => {
  const { rubrica_padrao_id, categoria_id, descricao, unidade, quantidade, valor_unitario, justificativa } = req.body
  if (!categoria_id || !descricao?.trim()) {
    return res.status(400).json({ erro: 'categoria_id e descricao são obrigatórios' })
  }

  const ordemResult = await pool.query(
    'SELECT COALESCE(MAX(ordem), 0) + 1 as proxima FROM itens_orcamento WHERE orcamento_id = $1',
    [req.params.id]
  )

  const { rows } = await pool.query(
    `INSERT INTO itens_orcamento (orcamento_id, rubrica_padrao_id, categoria_id, descricao, unidade, quantidade, valor_unitario, justificativa, ordem)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
    [req.params.id, rubrica_padrao_id, categoria_id, descricao.trim(), unidade || 'serviço', quantidade || 1, valor_unitario || 0, justificativa, ordemResult.rows[0].proxima]
  )
  res.status(201).json(rows[0])
})

router.put('/:orcId/itens/:itemId', async (req, res) => {
  const { descricao, unidade, quantidade, valor_unitario, categoria_id, justificativa } = req.body
  const { rows } = await pool.query(
    `UPDATE itens_orcamento SET descricao=COALESCE($1,descricao), unidade=COALESCE($2,unidade),
     quantidade=COALESCE($3,quantidade), valor_unitario=COALESCE($4,valor_unitario),
     categoria_id=COALESCE($5,categoria_id), justificativa=COALESCE($6,justificativa)
     WHERE id=$7 AND orcamento_id=$8 RETURNING *`,
    [descricao, unidade, quantidade, valor_unitario, categoria_id, justificativa, req.params.itemId, req.params.orcId]
  )
  if (rows.length === 0) return res.status(404).json({ erro: 'Item não encontrado' })
  res.json(rows[0])
})

router.delete('/:orcId/itens/:itemId', async (req, res) => {
  const { rowCount } = await pool.query(
    'DELETE FROM itens_orcamento WHERE id = $1 AND orcamento_id = $2',
    [req.params.itemId, req.params.orcId]
  )
  if (rowCount === 0) return res.status(404).json({ erro: 'Item não encontrado' })
  res.status(204).send()
})

router.get('/:id/resumo', async (req, res) => {
  const orc = await pool.query('SELECT * FROM orcamentos WHERE id = $1', [req.params.id])
  if (orc.rows.length === 0) return res.status(404).json({ erro: 'Orçamento não encontrado' })

  const { bdi_percentual } = orc.rows[0]

  const totais = await pool.query(
    `SELECT c.codigo, c.nome, c.limite_percentual,
     SUM(i.quantidade * i.valor_unitario) as subtotal
     FROM itens_orcamento i
     JOIN categorias c ON i.categoria_id = c.id
     WHERE i.orcamento_id = $1
     GROUP BY c.id ORDER BY c.ordem`,
    [req.params.id]
  )

  const subtotal = totais.rows.reduce((s: number, r: any) => s + parseFloat(r.subtotal || 0), 0)
  const valorBdi = subtotal * (bdi_percentual / 100)
  const inss = subtotal * 0.20
  const iss = subtotal * 0.05
  const ir = subtotal * 0.015
  const total = subtotal + valorBdi + inss + iss + ir

  const alertas: string[] = []
  for (const cat of totais.rows) {
    if (cat.limite_percentual && subtotal > 0) {
      const pct = (parseFloat(cat.subtotal) / subtotal) * 100
      if (pct > parseFloat(cat.limite_percentual)) {
        alertas.push(`${cat.nome}: ${pct.toFixed(1)}% excede o limite SALIC de ${cat.limite_percentual}%`)
      }
    }
  }

  res.json({
    subtotal,
    bdi_percentual,
    valor_bdi: valorBdi,
    inss,
    iss,
    ir,
    impostos_total: inss + iss + ir,
    total,
    por_categoria: totais.rows,
    alertas_salic: alertas,
  })
})

export default router
