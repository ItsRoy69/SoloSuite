import { FastifyReply, FastifyRequest } from 'fastify'
import { signup, login } from '../services/auth.service'

export const signupController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const { name, email, password } = req.body as any
    const user = await signup(req.server, name, email, password)
    reply.code(201).send({ user })
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}

export const loginController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const { email, password } = req.body as any
    const { user, token } = await login(req.server, email, password)
    reply.send({ user, token })
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}
