import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const game = fileURLToPath(new URL('./game/',import.meta.url))
const port = Number(process.env.PORT || 8080)
const host = '127.0.0.1'
const mime = new Map([
  ['.html','text/html'],
  ['.js','text/javascript'],
  ['.txt','text/plain']
])
createServer(async (request,response)=>{
  try {
    const path = new URL(request.url || '/', 'http://localhost').pathname
    const name = path==='/' ? 'index.html' : decodeURIComponent(path.slice(1))
    const file = resolve(game,name)
    const type = mime.get(extname(file))
    if (!file.startsWith(resolve(game)+sep) || !type) throw Error()
    const bytes = await readFile(file)
    response.writeHead(200,{
      'Content-Type':type+'; charset=utf-8',
      'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff'
    })
    response.end(bytes)
  } catch {
    response.writeHead(404)
    response.end('Not found')
  }
}).listen(port,host,()=>console.log('ICEWING   http://'+host+':'+port))
