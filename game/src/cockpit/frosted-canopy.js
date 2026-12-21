import {c} from './instruments.js'
import {dice,clamp} from '../math.js'

const frost=document.createElement('canvas')
frost.width=1280
frost.height=560
const g=frost.getContext('2d'),rng=dice(631)
function dendrite(x,y,a,length,depth) {
  const dx=Math.cos(a)*length,dy=Math.sin(a)*length
  g.moveTo(x,y)
  g.lineTo(x+dx,y+dy)
  if(depth===0) return
  for(let i=1;i<=5;i++) {
    const t=i*.16
    const offset=.7+.21*rng()
    for(const sign of [-1,1]) dendrite(x+dx*t,y+dy*t,a+sign*offset,length*(.4-.28*t),depth-1)
  }
}
for(let i=0;i<5300;i++) {
  const angle=rng()*Math.PI*2
  const r=.69+.55*Math.sqrt(rng())
  const x=640+602*r*Math.cos(angle),y=295+282*r*Math.sin(angle)
  const size=rng()**4*35+1
  g.beginPath()
  g.strokeStyle='rgba(210,240,255,'+(.04+.33*rng())+')'
  g.lineWidth=.4+rng()
  dendrite(x,y,angle+2.5+rng(),size,size>14?2:1)
  g.stroke()
}
export function canopy(s) {
  c.save()
  c.beginPath()
  c.moveTo(0,15)
  c.lineTo(1280,15)
  c.lineTo(1280,525)
  c.quadraticCurveTo(640,431,0,525)
  c.clip()
  c.globalAlpha=clamp(s.iceMm.glass/9)
  c.translate(640,295)
  c.scale(1,.46)
  const fog=c.createRadialGradient(0,0,255,0,0,705)
  fog.addColorStop(0,'#e4fdff00')
  fog.addColorStop(.55,'#b5eeff18')
  fog.addColorStop(1,'#d1f3ffbc')
  c.fillStyle=fog
  c.fillRect(-640,-641,1280,1282)
  c.setTransform(1,0,0,1,0,0)
  c.drawImage(frost,0,0)
  c.restore()
}
