import {group,box,drum,strut} from '../world/mesh-workshop.js'

export const ink = 0x10223b
export const milk = 0xfff5da

export function wings(p,side,span,paint) {
  const half = span/2
  const wing = group(p,0,.94,-.45)
  box(wing,paint,side*half/2,0,0,half,.196,1.86)
  box(wing,ink,side*(half-.15),0,0,.32,.23,1.88)
  for (const [at,width,tint] of [[1.65,.61,milk],[1.18,.28,ink],[.86,.17,milk]]) {
    box(wing,tint,side*(half-at),0,0,width,.206,1.87)
  }
  for (const z of [-.36,.12,.52]) {
    box(wing,0xc84916,side*2.2,.1,z,2.48,.012,.016)
  }
  box(wing,ink,side*half*.5,.1,.62,half,.015,.024)
  drum(wing,milk,side*2.2,.11,-.08,.51,.02,.51)
  drum(wing,ink,side*2.2,.13,-.08,.41,.02,.41)
  box(wing,milk,side*2.2,.15,-.08,.57,.024,.15)
  box(wing,milk,side*2.2,.15,-.08,.15,.024,.57)
  for (const z of [-1.1,.16]) strut(p,ink,[side*.48,-.52,-.64],[side*half*.67,.9,z],.056)
  box(wing,side>0?0x29ffbc:0xff3344,half*side,0,-.32,.13,.16,.31,false)
  const flap = group(p,side*half*.32,.94,.46)
  box(flap,milk,0,0,.14,half*.49,.13,.29)
  return flap
}

export function undercarriage(p,side,skis) {
  for (const z of [-1.22,.12]) strut(p,ink,[side*.42,-.29,z],[side*1.15,-1.32,-.77],.075)
  const tire = group(p,side*1.15,-1.34,-.77)
  drum(tire,0x0b1422,0,0,0,.36,.28,.36).rotation.z = Math.PI/2
  drum(tire,milk,0,0,0,.18,.31,.18).rotation.z = Math.PI/2
  if (skis) {
    box(tire,ink,0,-.31,.08,.46,.1,2.44)
    box(tire,milk,0,-.2,-1.34,.46,.11,.52).rotation.x = .44
  }
}
