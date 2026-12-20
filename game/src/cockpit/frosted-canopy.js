import {c,stroke} from './instruments.js'
import {dice,clamp} from '../math.js'

// A persistent crystal field. The blower clears an ellipse around the sightline.
const frost = document.createElement('canvas')
frost.width = 1280
frost.height = 520
const g = frost.getContext('2d')
const rng = dice(8621)
for (let i=0;i<14500;i++) {
  const x = rng()*1280
  const y = rng()*520
  const edge = Math.hypot((x-640)/620,(y-296)/296)
  if (edge<.61+rng()*.46) continue
  g.save()
  g.translate(x,y)
  g.rotate(rng()*6.28)
  g.strokeStyle = 'rgba(219,247,255,'+(rng()*.55)+')'
  g.lineWidth = .6+rng()*1.6
  const r = rng()**3*24+1
  g.beginPath()
  for (let j=0;j<6;j++) {
    g.rotate(Math.PI/3)
    g.moveTo(0,0)
    g.lineTo(r,0)
    g.moveTo(r*.76,r*.27)
    g.lineTo(r*.48,0)
    g.lineTo(r*.76,-r*.27)
  }
  g.stroke()
  g.restore()
}
export function canopy(s) {
  const ice = clamp(s.iceMm.glass/9)*.83
  c.save()
  c.globalAlpha = ice
  const fog = c.createRadialGradient(640,300,120,640,300,660)
  fog.addColorStop(0,'#cbeaff00')
  fog.addColorStop(.54,'#afeaff22')
  fog.addColorStop(1,'#cbeaffcc')
  c.fillStyle = fog
  c.fillRect(0,0,1280,520)
  c.drawImage(frost,0,0)
  c.restore()
}
