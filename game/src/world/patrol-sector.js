import {field,light} from './runway-lights.js'
import {station} from './research-outpost.js'
import {group,box,drum,strut,oval} from './mesh-workshop.js'

export function sector(scene,job) {
  const set = group(scene)
  field(set,job.strip)
  field(set,job.spare)
  const airport=station(set)
  const target = group(set,0,0,job.mark)
  box(target,0xc9ebff,0,0,0,62,.9,58)
  box(target,0xf65415,0,4,0,13,8,11)
  drum(target,0x122446,0,12,0,.83,24,.83)
  light(target,0,25,0,49)
  const cargo = group(set)
  box(cargo,0xe92019,0,0,0,1.4,1.25,1.4)
  for(const [w,h] of [[.21,.89],[.89,.21]]) box(cargo,0xffffff,0,0,0,w,h,1.42,false)
  const silk=group(cargo)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8
    const panel=new THREE.Mesh(new THREE.SphereGeometry(2.55,6,10,a,Math.PI/8,0,1.52),
      new THREE.MeshPhongMaterial({color:i%2?0xfff7eb:0xf02818,side:2}))
    panel.scale.y=.64
    panel.position.y=3.33
    silk.add(panel)
    strut(silk,0xf9faff,[0,.5,0],[2.55*Math.cos(a),3.49,2.55*Math.sin(a)],.018)
  }
  const birds=[]
  for(let j=0;j<14;j++){
    const gull=group(set)
    oval(gull,0xdcecff,0,0,0,.16,.17,.72)
    const wings=[-1,1].map(sign=>{
      const tip=group(gull)
      oval(tip,0xf3f6ff,sign*.77,0,0,.91,.073,.32)
      oval(tip,0x283346,sign*1.46,0,.04,.32,.051,.16)
      return tip
    })
    birds.push({gull,wings})
  }
  return s=>{
    airport(s)
    birds.forEach(({gull,wings},i)=>{
      gull.position.set(89*Math.sin(i*.66+s.t*.17),8+3*Math.sin(i+s.t),job.mark-65+i*7-s.t*4)
      wings[0].rotation.z=Math.sin(s.t*5+i)*.45
      wings[1].rotation.z=-wings[0].rotation.z
    })
    cargo.visible = !!s.parcel
    if (s.parcel) {
      cargo.position.copy(s.parcel)
      silk.scale.setScalar(Math.min(.84,(s.t-s.releaseTime)*1.52))
      silk.visible=s.parcel.y>1
    }
  }
}
