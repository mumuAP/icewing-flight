import {fly} from './rigid-body.js'
import {contact} from './ice-strip-rollout.js'
import {record,compareHeat} from '../investigator/black-box.js'
import {payload} from '../decisions/payload-window.js'
import {alertPilot} from '../decisions/icing-dilemma.js'
import {clamp} from '../math.js'
import {monitor} from '../investigator/airmanship.js'

export function tick(s,input,dt) {
  if (s.finished) return
  s.t += dt
  if (!s.contact) {
    if (input.pitch || input.roll || input.yaw) s.guide = false
    if (input.power) {
      s.autoPower = false
      s.throttle = clamp(s.throttle+dt*input.power*.42)
    }
    compareHeat(s,input,dt)
    fly(s,input,dt)
    alertPilot(s)
    monitor(s,dt)
    payload(s,input,dt)
    if (s.parcel && s.parcel.y>1) {
      const v=s.dropVelocity, age=s.t-s.releaseTime
      const drag=dt*clamp(age-.36,0,1)*2.2
      v.x+=(s.wind.x-v.x)*drag
      v.z+=(s.wind.z-v.z)*drag
      v.y+=-9.81*dt-v.y*drag*.68
      s.parcel.addScaledVector(v,dt)
      s.parcel.y=Math.max(1,s.parcel.y)
    }
  }
  contact(s,input,dt)
  record(s)
}
