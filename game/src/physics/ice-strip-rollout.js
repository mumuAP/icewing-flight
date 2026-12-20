import {impact} from '../investigator/black-box.js'
import {conclude} from '../investigator/landing-grade.js'
import {ground} from '../world/fjord-glacier-terrain.js'

export function contact(s,input,dt) {
  const p = s.pos
  const overStrip = Math.abs(p.x-s.strip.x)<=s.strip.width && p.z<=s.strip.z
    && p.z>=s.strip.z-s.strip.length
  const floor = overStrip ? .66 : ground(p.x,p.z)
  if (!s.contact) {
    const hit = p.y<=floor+1.7
    const outside = Math.abs(p.x)>1800 || p.z< -1500 || p.z>5500 || s.t>235
    if (!hit && !outside) return
    const c = s.contact = impact(s)
    if (outside) return conclude(s,'Left patrol sector')
    p.y = floor+1.7
    if (floor>1) return conclude(s,'Glacier impact')
    if (c.roll>13) return conclude(s,'Wing strike')
    if (c.margin<0) return conclude(s,'Stall')
    if (c.sink<-(s.kit(2)?5:3.6)) return conclude(s,'Hard landing')
    if (c.offset>s.strip.width || c.long<0) return conclude(s,'Off strip')
    if (c.drift>5) return conclude(s,'Side load')
    s.heat = false
    s.throttle = 0
    s.velocity.y = 0
  }
  s.brake = input.brake || s.guide
  const friction = .65 + (s.brake ? (s.kit(9)?5:2.75):0)
  s.velocity.x *= Math.exp(-dt*2)
  s.velocity.z = Math.min(0,s.velocity.z+dt*friction)
  s.airspeed = Math.abs(s.velocity.z)
  p.addScaledVector(s.velocity,dt)
  s.attitude.slerp(new THREE.Quaternion(),dt*4)
  if (p.z<s.strip.z-s.strip.length) conclude(s,'Overrun')
  else if (Math.abs(p.x-s.strip.x)>s.strip.width) conclude(s,'Edge excursion')
  else if (!s.airspeed) conclude(s,'')
}
