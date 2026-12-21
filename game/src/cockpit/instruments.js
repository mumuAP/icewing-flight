export const canvas = document.querySelector('#panel')
export let c = canvas.getContext('2d')
export function drawSurface(surface,draw) {
  const hud=c
  c=surface.getContext('2d')
  try { draw() } finally { c=hud }
}
export const white = '#f1fbff'
export const cyan = '#64fbe6'
export const amber = '#ffb450'
export const red = '#ff6d53'
export const muted = '#9bb6cf'
export const navy = '#061429'
export const panel = 'rgba(4,17,36,.91)'
const hits = []
let mx = 0, my = 0

export function clear() {
  c.clearRect(0,0,1280,720)
  hits.length = 0
}
export function clearButtons() {
  hits.length = 0
}
export function text(str,x,y,size=14,color=white,bold=600,align='left',mono=false) {
  c.font = bold+' '+size+'px '+(mono?'Consolas, monospace':'"Segoe UI", sans-serif')
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'middle'
  c.fillText(str,x,y)
}
export function box(x,y,w,h,fill=panel,r=8,line='') {
  c.beginPath()
  c.roundRect(x,y,w,h,r)
  c.fillStyle = fill
  c.fill()
  if (line) {
    c.strokeStyle = line
    c.lineWidth = 1
    c.stroke()
  }
}
export function stroke(coords,color,width=1) {
  c.strokeStyle = color
  c.lineWidth = width
  c.beginPath()
  for(let i=0;i<coords.length;i+=2) c.lineTo(coords[i],coords[i+1])
  c.stroke()
}
export function circle(x,y,r,color,line='',width=1) {
  c.beginPath()
  c.arc(x,y,r,0,Math.PI*2)
  c.fillStyle = color
  c.fill()
  if (line) {
    c.strokeStyle = line
    c.lineWidth = width
    c.stroke()
  }
}
export function bar(x,y,w,f,color) {
  box(x,y,w,5,'#284056',2)
  box(x,y,Math.min(w,Math.max(0,w*f)),5,color,2)
}
export function button(id,label,x,y,w,h,selected=false,accent=cyan,size=13) {
  const hover = mx>=x && mx<x+w && my>=y && my<y+h
  hits.push({id,x,y,w,h})
  box(x,y,w,h,selected?accent:hover?'#26506b':'#102840',5,hover?white:selected?accent:'#34506a')
  text(label,x+w/2,y+h/2,size,selected?navy:white,720,'center')
}
export function point(e) {
  const rect = canvas.getBoundingClientRect()
  mx = (e.clientX-rect.x)*1280/rect.width
  my = (e.clientY-rect.y)*720/rect.height
  const item = hits.findLast(b=>mx>=b.x && mx<=b.x+b.w && my>=b.y && my<=b.y+b.h)
  canvas.style.cursor = item?'pointer':'default'
  return item?.id
}
export function brand(x,y) {
  for (let i=0;i<3;i++) {
    stroke([x+8*i,y+9,x+10+8*i,y-8],i===2?amber:cyan,5)
  }
  text('ICEWING',x+36,y,23,white,900)
}
