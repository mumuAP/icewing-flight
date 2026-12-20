import {box,text,stroke,muted,cyan,white,amber} from '../cockpit/instruments.js'

export function plot(s,x,y,w,h) {
  box(x,y,w,h,'#061323',7,'#26425c')
  const colors = [cyan,white,amber]
  for (let i=1;i<=4;i++) {
    const py = y+27+(h-40)*i/4
    stroke([x+10,py,x+w-10,py],'#183049')
  }
  colors.forEach((col,i)=>{
    const peak = Math.max(.1,...s.trace.map(p=>p[i]))
    const unit = ['M','M/S','MM'][i]
    const key = ['ALT','IAS','ICE'][i]
    text(key+'  '+peak.toFixed(i===2?1:0)+' '+unit,x+14+i*136,y+17,12,col,600,'left',true)
    const line = []
    s.trace.forEach((pt,j)=>{
      const u = j/Math.max(1,s.trace.length-1)
      line.push(x+11+(w-22)*u,y+h-13-pt[i]/peak*(h-47))
    })
    stroke(line,col,2)
  })
}
