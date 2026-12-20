import {box,drum,group,batch,strut} from './mesh-workshop.js'
import {light} from './runway-lights.js'

export function station(parent,x,z) {
  const base = group(parent,x,0,z)
  box(base,0x93c2e3,0,-1,0,142,3,232)
  for (let i=0;i<7;i++) {
    const hut = group(base,i%2*42-18,0,i*29-85)
    const h = i===2?24:7
    box(hut,i%2?0xb8421a:0x243957,0,h/2,0,32,h,18)
    box(hut,0xffffff,0,h,0,34,1.5,20)
    for (let j=-12;j<15;j+=5) {
      box(hut,0xffc95e,j,h-3,9.1,3,2,.3,false)
    }
    light(hut,-13,h-1,10,18)
    light(hut,12,h-1,10,17)
  }
  for (let i=0;i<7;i++) drum(base,i%2?0xef3513:0xfff4cc,-48,i*8+4,65,5,8,5)
  drum(base,0x182a45,-48,57,65,8,2,8)
  drum(base,0xffffb3,-48,61,65,5,6,5,false)
  drum(base,0xfb4812,-48,65,65,7,2,7)
  light(base,-48,61,69,48)
  for (const side of [-1,1]) strut(base,0x193044,[side*10,0,0],[0,64,0],.65)
  light(base,0,64,0,14)
  batch(base)
}
