import assert from 'node:assert/strict'
import {readdirSync,readFileSync,lstatSync} from 'node:fs'
import {join,resolve,dirname,sep,extname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildDossier} from '../vendor/makefun-game.ts'

const root = fileURLToPath(new URL('../',import.meta.url))
const game = join(root,'game')
const shots = join(root,'screenshots')
const images = readdirSync(shots).sort()
assert.equal(images.length,4)

function jpeg(data) {
  assert.equal(data.readUInt16BE(0),0xffd8)
  assert.equal(data.readUInt16BE(data.length-2),0xffd9)
  let i = 2
  while (i<data.length-4) {
    const tag = data.readUInt16BE(i)
    if (tag===0xffc0 || tag===0xffc2) {
      const h = data.readUInt16BE(i+5)
      const w = data.readUInt16BE(i+7)
      return [w,h]
    }
    const length = data.readUInt16BE(i+2)
    assert.ok(length>=2)
    i += length+2
  }
  throw Error('Missing JPEG frame')
}

for (const name of images) {
  assert.match(name,/^[1-4]-[a-z-]+\.jpg$/)
  const data = readFileSync(join(shots,name))
  assert.ok(data.length<=256*1024)
  assert.deepEqual(jpeg(data),[1280,720])
  console.log(name,data.length)
}

const seen = new Set()
function visit(file) {
  if (seen.has(file)) return
  assert.ok(file.startsWith(game+sep))
  assert.ok(lstatSync(file).isFile())
  seen.add(file)
  if (file.endsWith('.min.js')) return
  const source = readFileSync(file,'utf8')
  const html = extname(file)==='.html'
  const links = html ? /(?:src|href)="([^"]+)"/g :
    /(?:from\s*|import\s*\(?\s*)['"]([^'"]+)['"]/g
  for (const [,specifier] of source.matchAll(links)) {
    if (specifier.startsWith('data:')) continue
    assert.doesNotMatch(specifier,/^(?:[a-z]+:|\/)/i)
    visit(resolve(dirname(file),specifier))
  }
}
visit(join(game,'index.html'))
const modules = readdirSync(join(game,'src'),{recursive:true})
  .filter(file=>file.endsWith('.js'))
for (const file of modules) {
  assert.ok(seen.has(join(game,'src',file)),file)
}
console.log(modules.length,'reachable game modules')
assert.ok(modules.length>=35 && modules.length<=45)
const caps = {
  text_max_bytes:163840,
  screenshots:{max:4,max_bytes:262144},
  game_max_files:993,
  game_max_bytes:50331648,
  game_path_max_bytes:1000
}
const dossier = Buffer.from(buildDossier(root,caps))
console.log('Dossier bytes',dossier.length)
assert.ok(dossier.length<=1.25*1024*1024)
if (process.env.MAKEFUN_OUTPUT_DIR) {
  const built = readFileSync(join(process.env.MAKEFUN_OUTPUT_DIR,'dossier.json'))
  assert.ok(built.equals(dossier),'Dossier differs from the repository')
}
