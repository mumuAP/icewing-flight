import {clamp,angle,rad} from '../math.js'

export function guidance(s) {
  const d = s.pos.z-s.strip.z
  const cross = s.strip.x-s.pos.x
  const aim = clamp(cross/Math.max(145,d*.38),-.75,.75)
  const target = Math.max(1.7,1.7 + d*.105)
  s.cross = cross
  s.distance = d
  s.glide = target-s.pos.y
  s.lock = d<1350 && d>0 && Math.abs(cross)<85
  s.climbing = s.t<s.climbEnd
  const offset = s.climbing ? Math.max(95,s.ceiling+35-target) : 0
  const flare = s.pos.y<9 && d<95
  const vs = flare ? -1.08 : clamp((s.glide+offset)*.33 + s.velocity.z*.105,-9,8)
  const crab = Math.asin(clamp(s.wind.x/Math.max(20,s.airspeed),-.5,.5))
  const desired = clamp(1.7*angle(aim-crab-s.heading),-.54,.54)
  const bank = d<90 ? 0 : -desired
  const speed = Math.max(29,s.stall*1.22) + clamp((d-120)/1080)*16
  const lift = s.massNow*9.81 / Math.max(200,s.qArea*Math.cos(s.roll))
  const trim = (lift/(1-.006*(s.iceMm.left+s.iceMm.right))-.41-(s.kit(15)?.27:.23)*s.flaps)/4.9
  const gamma = Math.atan2(vs-s.wind.y,Math.max(16,s.airspeed))
  const pitch = clamp(gamma+trim+.018*(vs-s.velocity.y),-.32,.32)
  if (s.autoPower) {
    const thrust = s.qArea*s.cd + s.massNow*(9.81*Math.sin(gamma)+.65*(speed-s.airspeed))
    s.throttle = clamp(thrust/s.frame.thrust)
  }
  if (s.guide && !s.manualFlaps) s.flaps = d<360?2:d<850?1:0
  return {bank,pitch}
}
