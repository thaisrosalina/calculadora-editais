import { Router } from 'express'
import pool from '../db/pool.js'

const router = Router()

router.get('/', async (_req, res) => {
  const { rows } = await pool.query(
    `SELECT p.*,
      (SELECT COUNT(*) FROM orcamentos WHERE projeto_id = p.id) as total_orcamentos
     FROM projetos p ORDER BY p.atualizado_em DESC`
  )
  res.json(rows)
})

router.get('/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM projetos WHERE id = $1', [req.params.id])
  if (rows.length === 0) return res.status(404).json({ erro: 'Projeto não encontrado' })
  res.json(rows[0])
})

router.post('/', async (req, res) => {
  const { nome, proponente, edital, municipio, uf, segmento, vigencia_meses, observacoes } = req.body
  if (!nome?.trim()) return res.status(400).json({ erro: 'Nome é obrigatório' })

  const { rows } = await pool.query(
    `INSERT INTO projetos (nome, proponente, edital, municipio, uf, segmento, vigencia_meses, observacoes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    [nome.trim(), proponente, edital, municipio, uf, segmento, vigencia_meses, observacoes]
  )
  res.status(201).json(rows[0])
})

router.put('/:id', async (req, res) => {
  const { nome, proponente, edital, municipio, uf, segmento, vigencia_meses, observacoes } = req.body
  const { rows } = await pool.query(
    `UPDATE projetos SET nome=$1, proponente=$2, edital=$3, municipio=$4, uf=$5, segmento=$6,
     vigencia_meses=$7, observacoes=$8, atualizado_em=NOW()
     WHERE id=$9 RETURNING *`,
    [nome, proponente, edital, municipio, uf, segmento, vigencia_meses, observacoes, req.params.id]
  )
  if (rows.length === 0) return res.status(404).json({ erro: 'Projeto não encontrado' })
  res.json(rows[0])
})

router.delete('/:id', async (req, res) => {
  const { rowCount } = await pool.query('DELETE FROM projetos WHERE id = $1', [req.params.id])
  if (rowCount === 0) return res.status(404).json({ erro: 'Projeto não encontrado' })
  res.status(204).send()
})

export default router
