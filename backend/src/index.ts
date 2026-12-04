import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import process from 'node:process'
import routes from './routes/index.js'


process.loadEnvFile(".env")

const app = new Hono()

app.get('/', (c) => {
  return c.html('<h1 style="color:green;text-align:center;margin-top:10rem">Hello Family Plan API!</h1>')
})

app.route("/",routes)

serve({
  fetch: app.fetch,
  port: Number(process.env.PORT)
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
