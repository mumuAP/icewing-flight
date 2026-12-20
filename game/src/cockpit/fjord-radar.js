import {c,circle,stroke,cyan,muted,amber,white,text} from './instruments.js'
import {clamp} from '../math.js'

export function radar(s,x,y,r) {
  circle(x,y,r,'#061928e8','#547692',2)
  c.save()
  c.clip()
  c.translate(x,y)
  c.rotate(-s.heading)
  for(const side of [-1,1]) {
    const line = []
    for(let i=-r;i<=r;i+=4) {
      const z = s.pos.z+i*13
      line.push((side*(475+52*Math.sin(z*.008)+32*Math.cos(z*.017))-s.pos.x)/13,i)
    }
    stroke(line,'#4a879e',5)
  }
  for (const f of [.35,.7]) circle(0,0,r*f,'transparent','#335667')
  for(const strip of [s.job.strip,s.job.spare]) {
    const px = (strip.x-s.pos.x)/13
    const py = (strip.z-s.pos.z)/13
    stroke([px,py,px,py-strip.length/13],s.strip===strip?cyan:muted,4)
  }
  if (!s.delivered && s.job.type<4) {
    circle(-s.pos.x/13,clamp((s.job.mark-s.pos.z)/13,5-r,r),4,amber)
  }
  text('N',0,10-r,10,cyan,700,'center')
  c.restore()
  stroke([x-7,y+5,x,y-8,x+7,y+5,x,y+2,x-7,y+5],white,2)
}
