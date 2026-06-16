import { Router } from 'express'
import pool from '../db/pool.js'

const router = Router()

router.get('/', async (_req, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM categorias ORDER BY ordem'
  )
  res.json(rows)
})

router.get('/:id/rubricas', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM rubricas_padrao WHERE categoria_id = $1 AND ativo = true ORDER BY nome',
    [req.params.id]
  )
  res.json(rows)
})

export default router
