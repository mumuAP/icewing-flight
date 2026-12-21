import {clamp,dice} from '../math.js'
import {group,box,shape,batch} from '../world/mesh-workshop.js'

const spike = new THREE.ConeGeometry(.052,1,5)
export function vortices(p,half) {
  const root=group(p)
  const seeds=dice(211)
  const flakes=[]
  for(let i=0;i<95;i++) {
    const x=(seeds()-.5)*half*2
    const f=shape(root,spike,0xe1faff,x,1,0,1,.14,1,false)
    flakes.push([f,seeds(),seeds()])
  }
  const wisps=[]
  for(const side of [-1,1]) {
    for(let i=0;i<22;i++) {
      const geo=new THREE.BufferGeometry().setFromPoints(Array.from({length:16},(_,j)=>
        new THREE.Vector3(side*(half-.1+Math.sin(j*.44)*j*.017)+seeds()*.055,
          1-j*.035+j*seeds()*.014,.12+j*(.2+seeds()*.08))))
      const line=new THREE.Line(geo,new THREE.LineBasicMaterial({
        color:0xe4ffff,transparent:true,opacity:.077,depthWrite:false
      }))
      root.add(line)
      wisps.push(line)
    }
  }
  return s=>{
    root.visible=!s.contact && s.airspeed>15
    const steam=!!s.heating && Math.max(s.iceMm.left,s.iceMm.right)>.2
    wisps.forEach((line,i)=>{
      line.scale.z=.85+.24*Math.sin(i+s.t*7)
      line.scale.x=steam && i%2?.72:1
      line.material.color.setHex(steam?0x6ecbff:0xf0ffff)
    })
    for(const [f,a,b] of flakes) {
      const life=(s.t*2.2+a)%1
      f.visible=steam
      f.position.z=life*7-.8
      f.position.y=.95-life*life*b*2
      f.rotation.x=life*17
    }
  }
}
export function rime(plane,side,width,y,z,seed) {
  const edge = group(plane,0,y,z)
  const teeth = group(plane,0,y,z)
  const rng = dice(seed)
  const ice = new THREE.MeshPhongMaterial({color:0xc9edff,specular:0xffffff,shininess:82,flatShading:true})
  const crystal = new THREE.IcosahedronGeometry(1,0)
  for (let i=0;i<135;i++) {
    const x = (i+.5)*width*side/138
    const length = .11+.18*rng()
    const shard=new THREE.Mesh(crystal,ice)
    shard.scale.set(width/68,.092+rng()*.077,length)
    shard.position.set(x,.022,length*.29+Math.abs(x)*.017)
    shard.rotation.x=rng()*.63
    edge.add(shard)
    if (rng()>.32) {
      const h = rng()*.28+.06
      shape(teeth,spike,0xd1faff,x,-h*.5,0,1,h,1,false).rotation.x = Math.PI-.18
    }
  }
  batch(edge)
  batch(teeth)
  return mm=>{
    edge.visible = teeth.visible = mm>.07
    edge.scale.z = clamp(mm/7,.25,2.1)
    edge.scale.y = clamp(mm/7,.08,1.75)
    teeth.scale.y = clamp(mm/8,.01,1.8)
  }
}
