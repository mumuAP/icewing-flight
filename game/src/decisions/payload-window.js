import {callout} from '../physics/flight-state.js'

export function payload(s,input,dt) {
  const {type,mark} = s.job
  const range = Math.hypot(s.pos.z-mark,s.pos.x)
  const scan = type===3
  const reach = scan && s.kit(4)?205:type===1 && s.kit(14)?185:125
  s.range = range
  s.available = range<reach && s.pos.y<(type===2?105:135)
  if (s.delivered || type>3) return
  if (s.available && input.action) {
    if (scan || type===1) {
      s.link += dt
      s.delivered = s.link>=(scan?3:2)
    } else {
      s.delivered = s.released = true
      s.parcel = s.pos.clone()
      s.releaseTime=s.t
      s.dropVelocity=s.velocity.clone()
      // Port-side ejector clears the ski and opens the chute outside the slipstream.
      s.dropVelocity.x-=5.8
    }
    if (s.delivered) callout(s,'STATION CONFIRMED   /   +300')
  }
}
