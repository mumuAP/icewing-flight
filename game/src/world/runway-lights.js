import {box,group,drum,oval,batch} from './mesh-workshop.js'
import {dice} from '../math.js'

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

const halo = new THREE.MeshBasicMaterial({map:haloMap(),color:0xffac50,transparent:true,opacity:.68,depthWrite:false})
const floor=new THREE.PlaneGeometry(1,1)
export function light(parent,x,y,z,size) {
  const r=Math.min(.49,size*.022)
  drum(parent,0x112944,x,y-.45,z,.095,1.2,.095)
  drum(parent,0xff972c,x,y,z,r,.65,r,false)
  oval(parent,0xffef99,x,y+.32,z,r,.24,r,false)
  if(y>2) return
  const pool=new THREE.Mesh(floor,halo)
  pool.rotation.x=-Math.PI/2
  pool.scale.set(9,10,1)
  pool.position.set(x,.72,z)
  parent.add(pool)
}

function packedSnow() {
  const cv=document.createElement('canvas')
  cv.width=cv.height=1024
  const c=cv.getContext('2d')
  const random=dice(707)
  c.fillStyle='#69859c'
  c.fillRect(0,0,1024,1024)
  for(let i=0;i<43000;i++) {
    c.fillStyle=i%2?'#172f4616':'#e4ffff1d'
    c.fillRect(random()*1024,random()*1024,random()*5,random()*21)
  }
  for(const x of [276,303,451,485,546,583,677,726]){
    c.fillStyle='#172d4655'
    c.fillRect(x,0,7,1024)
    for(let y=0;y<1024;y+=6) c.fillRect(x,y,7,3)
  }
  const map=new THREE.CanvasTexture(cv)
  map.colorSpace=THREE.SRGBColorSpace
  map.wrapT=THREE.RepeatWrapping
  map.repeat.y=9
  map.anisotropy=8
  return new THREE.MeshPhongMaterial({map,shininess:36})
}
export const snow=packedSnow()
export function field(root,strip) {
  const {x,z,width:w,length:l} = strip
  const pad = group(root,x,0,z)
  box(pad,0x5e8bb0,0,-1,-l/2,2*w+36,3,l+32)
  box(pad,0x304664,0,.56,-l/2,2*w,.12,l).material=snow
  for (let d=18;d<l;d+=32) box(pad,0xffffff,0,.66,-d,1.35,.06,14)
  for (const sign of [-1,1]) {
    box(pad,0xe3ffff,w*sign,.67,-l/2,.7,.04,l)
    for (let d=0;d<=l;d+=17) {
      light(pad,w*sign,1.64,-d,25)
      box(pad,0xffce68,w*sign,.721,-d,1.4,.04,2.2,false)
    }
    for (let i=1;i<=5;i++) box(pad,0xfaffff,i*sign*w/6,.66,-12,2,.06,18)
    for (let i=1;i<=6;i++) light(pad,sign*(w+4*i),1,0,15)
    for (let i=1;i<=7;i++) light(pad,sign*8,1,i*23,14)
  }
  batch(pad)
  return pad
}
