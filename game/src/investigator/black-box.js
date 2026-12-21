import {deg} from '../math.js'
import {fly} from '../physics/rigid-body.js'
import {ground} from '../world/fjord-glacier-terrain.js'

// Fork before the first powered heating tick. Only the heat command changes.
export function compareHeat(s,input,dt) {
  if(!s.shadowFlight && (s.heat || s.surge>0) && s.fuel>0) {
    const cold={...s,heat:false,surge:0,iceMm:{...s.iceMm}}
    for(const key of ['pos','velocity','attitude','rates','wind']) cold[key]=s[key].clone()
    s.shadowFlight=cold
    s.heatStart=s.t-dt
  }
  const cold=s.shadowFlight
  if(!cold || s.alternative) return
  cold.t=s.t
  for(const k of ['guide','autoPower','manualFlaps','trim','released','strip','climbEnd']) cold[k]=s[k]
  if(!s.autoPower) cold.throttle=s.throttle
  if(s.manualFlaps || !s.guide) cold.flaps=s.flaps
  fly(cold,input,dt)
  const delay=Math.round(s.t-s.heatStart)
  if(cold.separated>.02) {
    s.alternative='Heat off   /   '+cold.firstWing+' wing stall at +'+delay+' s'
  } else if(cold.pos.y<=1.7+ground(cold.pos.x,cold.pos.z)) {
    s.alternative='Heat off   /   contact at +'+delay+' s, '+cold.velocity.y.toFixed(1)+' m/s'
  }
}

export function comparison(s) {
  if(s.alternative) return s.alternative
  const cold=s.shadowFlight
  if(!cold) return 'Heat off throughout   /   no comparison'
  const delta=cold.stall-s.contact.stall
  return 'Heat off   /   stall speed '+(delta>=0?'+':'')+delta.toFixed(1)+' m/s at impact'
}

export function record(s) {
  const now = s.t
  if (now-(s.history.at(-1)?.t ?? -1)<.095 && !s.finished) return
  const {pos,attitude,iceMm,parcel,history,trace,shadowFlight,...data} = s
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
