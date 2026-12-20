import {deg} from '../math.js'

export function record(s) {
  const now = s.t
  if (now-(s.history.at(-1)?.t ?? -1)<.095 && !s.finished) return
  const {pos,attitude,iceMm,parcel,history,trace,...data} = s
  history.push({...data,pos:pos.clone(),attitude:attitude.clone(),
    iceMm:{...iceMm},parcel:parcel?.clone(),velocity:s.velocity.clone()})
  trace.push([pos.y,s.airspeed,Math.max(iceMm.left,iceMm.right)])
}

export function impact(s) {
  const {left,right} = s.iceMm
  return {
    sink:s.velocity.y,
    roll:Math.abs(s.roll)*deg,
    drift:Math.abs(s.velocity.x),
    speed:s.airspeed,
    margin:s.airspeed-s.stall,
    offset:Math.abs(s.strip.x-s.pos.x),
    long:s.strip.z-s.pos.z,
    side:left>=right?'Port':'Starboard',
    worst:Math.max(left,right),
    stall:s.stall,
    fuel:s.fuel
  }
}
