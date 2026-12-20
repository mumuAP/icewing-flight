import {box,group,drum,oval,batch} from './mesh-workshop.js'

export function haloMap() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const c = canvas.getContext('2d')
  const g = c.createRadialGradient(32,32,0,32,32,32)
  g.addColorStop(0,'white')
  g.addColorStop(.12,'rgba(255,245,204,.92)')
  g.addColorStop(.29,'rgba(255,193,94,.34)')
  g.addColorStop(1,'rgba(255,100,20,0)')
  c.fillStyle = g
  c.fillRect(0,0,64,64)
  return new THREE.CanvasTexture(canvas)
}

const halo = new THREE.SpriteMaterial({map:haloMap(),color:0xff7a1b,depthWrite:false})
export function light(parent,x,y,z,size) {
  const lamp = new THREE.Sprite(halo)
  lamp.position.set(x,y,z)
  lamp.scale.setScalar(size)
  parent.add(lamp)
  oval(parent,0xff9f26,x,y,z,size*.035,size*.035,size*.035,false)
}

export function field(root,strip) {
  const {x,z,width:w,length:l} = strip
  const pad = group(root,x,0,z)
  box(pad,0x5e8bb0,0,-1,-l/2,2*w+36,3,l+32)
  box(pad,0x304664,0,.56,-l/2,2*w,.12,l)
  for (let d=18;d<l;d+=32) box(pad,0xffffff,0,.66,-d,1.35,.06,14)
  for (const sign of [-1,1]) {
    box(pad,0xe3ffff,w*sign,.67,-l/2,.7,.04,l)
    for (let d=0;d<=l;d+=31) light(pad,w*sign,1.64,-d,25)
    for (const f of [.33,.56,.8]) box(pad,0x3c5472,w*sign*f,.635,-l/2,.31,.01,l)
    for (let i=1;i<=5;i++) box(pad,0xfaffff,i*sign*w/6,.66,-12,2,.06,18)
    for (let i=1;i<=6;i++) light(pad,sign*(w+4*i),1,0,15)
    for (let i=1;i<=7;i++) light(pad,sign*8,1,i*23,14)
  }
  batch(pad)
  return pad
}
