import dotenv from 'dotenv'
dotenv.config()

import app from './app'

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '5000', 10)
    await app.listen({ port, host: '0.0.0.0' })
    console.log(`🚀 Backend running on http://localhost:${port}`)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()
