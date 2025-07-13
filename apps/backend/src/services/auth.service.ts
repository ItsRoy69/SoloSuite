import { FastifyInstance } from 'fastify'
import bcrypt from 'bcrypt'

export const signup = async (fastify: FastifyInstance, name: string, email: string, password: string) => {
  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await fastify.prisma.user.create({
    data: { name, email, password: hashedPassword }
  })
  return user
}

export const login = async (fastify: FastifyInstance, email: string, password: string) => {
  const user = await fastify.prisma.user.findUnique({ where: { email } })
  if (!user) throw new Error('Invalid email or password')

  const passwordMatch = await bcrypt.compare(password, user.password)
  if (!passwordMatch) throw new Error('Invalid email or password')

  const token = fastify.jwt.sign({ id: user.id, email: user.email })
  return { user, token }
}

export const getMe = async (fastify: FastifyInstance, userId: string) => {
  const user = await fastify.prisma.user.findUnique({ 
    where: { id: userId },
    select: { id: true, name: true, email: true, createdAt: true }
  })
  if (!user) throw new Error('User not found')
  return user
}
