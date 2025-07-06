import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import prismaPlugin from './plugins/prisma'
import authRoutes from './routes/auth.routes'

const app = Fastify({
  logger: true
})

app.register(cors, { origin: true })
app.register(jwt, { secret: process.env.JWT_SECRET })
app.register(prismaPlugin)
app.register(authRoutes, { prefix: '/api' })

app.get('/health', async (req, res) => {
  return { status: 'OK' }
})

export default app
