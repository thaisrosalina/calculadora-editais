import { Router } from 'express'
import pool from '../db/pool.js'

const router = Router()

router.get('/', async (req, res) => {
  const { categoria } = req.query
  let query = 'SELECT r.*, c.codigo as categoria_codigo, c.nome as categoria_nome FROM rubricas_padrao r JOIN categorias c ON r.categoria_id = c.id WHERE r.ativo = true'
  const params: string[] = []

  if (categoria) {
    params.push(String(categoria))
    query += ` AND c.codigo = $${params.length}`
  }

  query += ' ORDER BY c.ordem, r.nome'
  const { rows } = await pool.query(query, params)
  res.json(rows)
})

export default router
