import {clamp,dice} from '../math.js'
import {group,box,shape,batch} from '../world/mesh-workshop.js'

const spike = new THREE.ConeGeometry(.052,1,5)
export function rime(plane,side,width,y,z,seed) {
  const edge = group(plane,0,y,z)
  const teeth = group(plane,0,y,z)
  const rng = dice(seed)
  for (let i=0;i<86;i++) {
    const x = (i+.5)*width*side/86
    const length = .12+.39*rng()
    box(edge,0xebffff,x,.012,length*.44,width/78,.13+rng()*.072,length,false)
    if (rng()>.32) {
      const h = rng()*.55+.13
      shape(teeth,spike,0xd1faff,x,-h*.5,0,1,h,1,false).rotation.x = Math.PI-.18
    }
  }
  batch(edge)
  batch(teeth)
  return mm=>{
    edge.visible = teeth.visible = mm>.07
    edge.scale.z = clamp(mm/5,.01,2.4)
    edge.scale.y = clamp(mm/3,.08,1.7)
    teeth.scale.y = clamp(mm/7,.01,2)
  }
}
