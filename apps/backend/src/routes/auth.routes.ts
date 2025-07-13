import { FastifyInstance } from 'fastify'
import { signupController, loginController, getMeController } from '../controllers/auth.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

async function authRoutes(fastify: FastifyInstance) {
  fastify.post('/auth/signup', signupController)
  fastify.post('/auth/login', loginController)
  fastify.get('/auth/me', { preHandler: authMiddleware }, getMeController)
}

export default authRoutes
