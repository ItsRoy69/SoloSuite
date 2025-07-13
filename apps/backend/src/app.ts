import dotenv from 'dotenv'
dotenv.config()

import Fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'
import prismaPlugin from './plugins/prisma'
import authRoutes from './routes/auth.routes'
import razorpayPlugin from './plugins/razorpay'
import invoiceRoutes from './routes/invoice.routes'
import scheduleRoutes from './routes/schedule.routes'
import redisPlugin from './plugins/redis'
import followupRoutes from './routes/followup.routes'

const app = Fastify({
  logger: true
})

app.register(cors, { origin: true })
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not defined');
}
app.register(jwt, { secret: process.env.JWT_SECRET as string })
app.register(prismaPlugin)
app.register(authRoutes, { prefix: '/api' })
app.register(razorpayPlugin)
app.register(invoiceRoutes, { prefix: '/api' })
app.register(scheduleRoutes, { prefix: '/api' })
app.register(redisPlugin)
app.register(followupRoutes, { prefix: '/api' })

app.get('/health', async (req, res) => {
  return { status: 'OK' }
})

export default app
