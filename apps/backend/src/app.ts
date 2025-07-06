import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import prismaPlugin from './plugins/prisma'

const app = Fastify({
  logger: true
})

app.register(cors, { origin: true })
app.register(jwt, { secret: process.env.JWT_SECRET || 'supersecret' })
app.register(prismaPlugin)

// Example route
app.get('/health', async (req, res) => {
  return { status: 'OK' }
})

export default app
