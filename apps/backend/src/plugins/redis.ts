import fp from 'fastify-plugin'
import Redis, { Redis as RedisType } from 'ioredis'

export default fp(async (fastify, opts) => {
  const redis = new Redis(process.env.REDIS_URL as string)
  fastify.decorate('redis', redis)
})

declare module 'fastify' {
  interface FastifyInstance {
    redis: RedisType
  }
}
