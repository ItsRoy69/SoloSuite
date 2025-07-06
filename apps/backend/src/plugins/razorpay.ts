import fp from 'fastify-plugin'
import Razorpay from 'razorpay'

export default fp(async (fastify, opts) => {
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID as string,
    key_secret: process.env.RAZORPAY_KEY_SECRET as string
  })

  fastify.decorate('razorpay', razorpay)
})

declare module 'fastify' {
  interface FastifyInstance {
    razorpay: Razorpay
  }
}
