import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function localInsightsApi() {
  return {
    name: 'local-insights-api',
    configureServer(server) {
      server.middlewares.use('/api/insights', async (req, res, next) => {
        const dimension = decodeURIComponent(
          (req.url || '').split('?')[0].replace(/^\/+|\/+$/g, '')
        )
        if (!dimension || dimension.includes('/')) return next()

        try {
          const { default: handler } = await server.ssrLoadModule(
            '/../api/insights/[dimension].js'
          )
          req.query = { dimension }
          res.status = (code) => {
            res.statusCode = code
            return res
          }
          res.json = (body) => {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(body))
          }
          await handler(req, res)
        } catch (err) {
          server.config.logger.error(String(err?.stack || err))
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Local insights API failed.' }))
        }
      })
    },
  }
}

export default defineConfig({
  base: "/", // 🔥 critical for Vercel deployment

  plugins: [react(), localInsightsApi()],

  server: {
    fs: { allow: ['..'] },
  },
})
