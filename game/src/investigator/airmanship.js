import {clamp,deg} from '../math.js'

// Accumulate from the fixed-rate integrator. A slow display must not change the result.
export function monitor(s,dt) {
  const log = s.log
  log.seconds += dt
  if (!s.guide) log.manual += dt
  if (s.heating) log.hot += dt
  if (s.bingo) log.reserve += dt
  if (s.decision && !s.choice) log.delay += dt
  const mm = Math.max(s.iceMm.left,s.iceMm.right)
  const split = Math.abs(s.iceMm.left-s.iceMm.right)
  const margin = s.airspeed-s.stall
  if (mm>log.peak) {
    log.peak = mm
    log.peakTime = s.t
  }
  log.maxSplit = Math.max(log.maxSplit,split)
  log.minMargin = Math.min(log.minMargin,margin)
  log.maxRoll = Math.max(log.maxRoll,Math.abs(s.roll)*deg)
  if (margin<2 || s.separated>.2) log.buffet += dt
  if (mm>8) log.exposure += (mm-8)*dt
  if (s.distance<=300 && !log.gate) {
    log.gate = {
      time:s.t,
      cross:s.cross,
      glide:s.glide,
      roll:s.roll*deg,
      speed:s.airspeed,
      descent:s.velocity.y
    }
  }
}

export function newLog() {
  return {
    seconds:0,
    manual:0,
    hot:0,
    reserve:0,
    delay:0,
    peak:0,
    peakTime:0,
    maxSplit:0,
    minMargin:Infinity,
    maxRoll:0,
    buffet:0,
    exposure:0,
    gate:null
  }
}

export function points(s) {
  const log = s.log
  const c = s.contact
  const gate = log.gate
  const hand = log.manual/Math.max(1,log.seconds)
  const safe = gate && Math.abs(gate.cross)<10 &&
    Math.abs(gate.glide)<6 && Math.abs(gate.roll)<8
  const stick = Math.round(180*hand)
  const discipline = Math.round(clamp(log.exposure*.68+Math.max(0,log.peak-16)*10,0,240))
  const late = Math.round(clamp(log.delay-8,0,35)*2)
  const fuel = Math.round(clamp(log.reserve*2,0,100))
  const stall = Math.round(clamp(log.buffet*12,0,160))
  const landing = Math.round(c.roll*6 + c.offset*3 + c.worst*6 + Math.abs(c.sink+1)*40)
  const rewards = [
    ['Return to base',780],
    ['Mission objective',s.delivered?300:0],
    ['Stabilized at 300 m',safe?40:0],
    ['Hand flying',stick],
    ['Extra cargo',s.kit(10)?150:0]
  ]
  const costs = [
    ['Dispatch response',s.penalty],
    ['Decision delay',late],
    ['Icing above 8 mm',discipline],
    ['Time on reserve',fuel],
    ['Near stall',stall],
    ['Touchdown error',landing]
  ]
  const sum = entries=>entries.reduce((value,row)=>value+row[1],0)
  const total = s.failure?0:Math.max(0,sum(rewards)-sum(costs))
  return {rewards,costs,total}
}
