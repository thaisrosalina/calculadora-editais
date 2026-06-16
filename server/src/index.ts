import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import categoriasRouter from './routes/categorias.js'
import rubricasRouter from './routes/rubricas.js'
import projetosRouter from './routes/projetos.js'
import orcamentosRouter from './routes/orcamentos.js'

dotenv.config({ path: '../.env' })

const app = express()
const PORT = parseInt(process.env.PORT || '3001')

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'] }))
app.use(express.json())

app.use('/api/categorias', categoriasRouter)
app.use('/api/rubricas', rubricasRouter)
app.use('/api/projetos', projetosRouter)
app.use('/api/orcamentos', orcamentosRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`\n  🎭 Calculadora de Editais — API`)
  console.log(`  ➜ http://localhost:${PORT}`)
  console.log(`  ➜ Health: http://localhost:${PORT}/api/health\n`)
})
