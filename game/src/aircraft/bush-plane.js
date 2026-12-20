import {group,oval,box,drum,strut} from '../world/mesh-workshop.js'
import {ink,milk,wings,undercarriage} from './polar-livery.js'
import {rime} from './ice-accretion.js'

export function aircraft(scene,s) {
  const p = group(scene)
  const {color,span} = s.frame
  oval(p,color,0,-.03,.42,.81,.82,3.43)
  oval(p,milk,0,-.16,.68,.805,.57,3.56)
  oval(p,ink,0,-.19,.56,.811,.38,3.47)
  box(p,ink,0,.46,-.48,1.47,.88,1.97)
  box(p,0x267397,0,.52,-.52,1.5,.68,1.97)
  box(p,0x102439,0,.5,.5,1.3,.63,.08)
  const prop = group(p,0,-.05,-3)
  drum(p,color,0,-.05,-2.34,.78,1.07,.78).rotation.x = Math.PI/2
  drum(p,ink,0,-.05,-2.79,.79,.18,.79).rotation.x = Math.PI/2
  oval(prop,milk,0,0,-.09,.25,.25,.36)
  for (let i=0;i<3;i++) {
    const blade = group(prop)
    blade.rotation.z = i*2.0944
    oval(blade,ink,0,.81,0,.13,.82,.05)
    box(blade,0xffb632,0,1.54,0,.133,.14,.072)
  }
  box(p,color,0,.16,3.35,4.42,.14,1.03)
  box(p,ink,0,.15,3.88,4.28,.12,.1)
  box(p,color,0,.69,3.31,.18,1.72,1.16).rotation.x = .27
  box(p,milk,0,1.14,3.43,.19,.26,1.18)
  box(p,ink,0,1.47,3.55,.2,.21,1.16)
  box(p,0xff2817,0,1.62,3.74,.13,.1,.15,false)
  strut(p,ink,[0,-.19,2.73],[0,-1.5,3.19],.079)
  drum(p,ink,0,-1.51,3.19,.18,.17,.18).rotation.z = 1.57
  const frost = [], flaps = []
  for (const side of [-1,1]) {
    flaps.push(wings(p,side,span,color))
    undercarriage(p,side,s.kit(2))
    for (const z of [-1.49,-.68,.48]) box(p,color,side*.75,.52,z,.07,.8,.086)
    box(p,milk,side*1.67,.17,3.35,.36,.142,1.04)
    frost.push(rime(p,side,span/2,1.02,-1.39,side*712))
    frost.push(rime(p,side,2.22,.21,2.83,side*33))
    if (s.kit(3)) oval(p,ink,side*2.86,.62,-.38,.21,.26,1.24)
    if (s.kit(4)) oval(p,0xffffc0,side*1.22,.84,-1.41,.18,.14,.1,false)
  }
  if (s.kit(10)) box(p,ink,0,-.77,.05,.96,.48,2.3)
  return state=>{
    p.position.copy(state.pos)
    p.quaternion.copy(state.attitude)
    prop.rotation.z = state.fuel ? state.t*(37+state.throttle*45) : 0
    flaps.forEach(f=>f.rotation.x=state.flaps*.25)
    const {left,right,tail} = state.iceMm
    frost[0](left)
    frost[1](tail)
    frost[2](right)
    frost[3](tail)
    return p
  }
}
