import {fly} from './rigid-body.js'
import {contact} from './ice-strip-rollout.js'
import {record} from '../investigator/black-box.js'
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
    fly(s,input,dt)
    alertPilot(s)
    monitor(s,dt)
    payload(s,input,dt)
    if (s.parcel) s.parcel.y = Math.max(1,s.parcel.y-10*dt)
  }
  contact(s,input,dt)
  record(s)
}
