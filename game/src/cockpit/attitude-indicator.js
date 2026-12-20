import {c,circle,stroke,text,white,amber,muted,cyan} from './instruments.js'
import {rad,deg} from '../math.js'

export function horizon(s,x,y,r) {
  circle(x,y,r+10,'#0a101b','#415669',3)
  circle(x,y,r,'#326c9f')
  c.save()
  c.clip()
  c.translate(x,y)
  c.rotate(-s.roll)
  c.save()
  c.translate(0,s.pitch*deg*3)
  c.fillStyle = '#985232'
  c.fillRect(-240,0,480,480)
  stroke([-140,0,140,0],white,2)
  for (let a=-20;a<=20;a+=5) {
    if (!a) continue
    const l = a%10?12:26
    stroke([-l,-a*3,l,-a*3],white)
    if (l>20) text(Math.abs(a),32,-a*3,10)
  }
  c.restore()
  for (let i=-60;i<=60;i+=10) {
    c.save()
    c.rotate(i*rad)
    stroke([0,2-r,0,(i%30===0?15:9)-r],white,2)
    c.restore()
  }
  c.restore()
  stroke([x-6,y-r+22,x,y-r+12,x+6,y-r+22,x-6,y-r+22],amber,3)
  stroke([x-52,y,x-16,y,x-11,y+7,x,y,x+11,y+7,x+16,y,x+52,y],amber,4)
}

export function dial(x,y,r,name,value,max,unit,color=cyan) {
  circle(x,y,r+7,'#081120','#354857',3)
  c.save()
  c.translate(x,y)
  for (let i=0;i<=30;i++) {
    c.save()
    c.rotate((-135+9*i)*rad)
    stroke([0,-r,0,-r+(i%5?6:12)],i>25?amber:muted,2)
    c.restore()
  }
  c.rotate((-135+270*value/max)*rad)
  stroke([0,6,0,9-r],color,3)
  c.restore()
  circle(x,y,6,color)
  text(name,x,y-21,12,muted,700,'center')
  text(Math.round(value)+' '+unit,x,y+26,16,white,700,'center',true)
}
