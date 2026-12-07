import fs from 'node:fs'
import path from 'node:path'

function attachMateriMiddleware(middlewares, htmlFile) {
  middlewares.use((req, res, next) => {
    const pathname = (req.url || '').split('?')[0]
    if (pathname === '/materi' || pathname === '/materi/' || pathname === '/materi/index.html') {
      if (fs.existsSync(htmlFile)) {
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(fs.readFileSync(htmlFile))
        return
      }
    }
    next()
  })
}

export default {
  plugins: [
    {
      name: 'materi-static-route',
      configureServer(server) {
        const devHtml = path.resolve(process.cwd(), 'public/materi/index.html')
        attachMateriMiddleware(server.middlewares, devHtml)
      },
      configurePreviewServer(server) {
        const distHtml = path.resolve(process.cwd(), 'dist/materi/index.html')
        attachMateriMiddleware(server.middlewares, distHtml)
      },
    },
  ],
}
