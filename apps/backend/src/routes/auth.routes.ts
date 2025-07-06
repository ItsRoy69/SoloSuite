import { FastifyInstance } from 'fastify'
import { signupController, loginController } from '../controllers/auth.controller'

async function authRoutes(fastify: FastifyInstance) {
  fastify.post('/auth/signup', signupController)
  fastify.post('/auth/login', loginController)
}

export default authRoutes
