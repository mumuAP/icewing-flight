import {clamp} from '../math.js'

export function engine(s,dt) {
  s.surge = Math.max(0,s.surge-dt)
  const hot = s.fuel>0 && (s.surge>0 || s.heat)
  const power = s.surge>0 ? 2.6 : hot ? 1 : 0
  s.heating = hot
  const flow = .09 + .39*s.throttle + power*.41*(s.kit(12)?.75:1) + (s.climbing ? .38 : 0)
    + (s.kit(5)?.035:0) + (s.kit(1) && hot?.04:0)
  s.fuel = Math.max(0,s.fuel - dt*flow)
  const ice = s.iceMm
  const catchRate = s.moisture * clamp(s.airspeed/42,.2,1.55) * (s.kit(8)?.68:1)
  const bias = clamp(s.wind.x*.044 + .22*Math.sin(s.t*.18),-.48,.48)*(s.kit(13)?.5:1)
  const boots = power * (s.kit(0)?2.5:1.25)
  function layer(mm,rate,melt) {
    return clamp(mm + dt*(rate*catchRate - melt),0,32)
  }
  ice.left = layer(ice.left,1+bias,boots)
  ice.right = layer(ice.right,1-bias,boots)
  ice.tail = layer(ice.tail,.72,power*(s.kit(6)?3:1))
  ice.glass = layer(ice.glass,1.24,power*1.75+(s.kit(5)&&s.fuel?1:0))
  const propLoss = s.kit(1) && hot ? 0 : (ice.left+ice.right)*.003
  const reserve = 6 + Math.max(0,s.pos.z-s.strip.z)*.008
  s.bingo = s.fuel < reserve
  s.flow = s.fuel ? flow : 0
  return s.fuel ? s.frame.thrust * (s.kit(11)?1.14:1)
    * s.throttle * (1 - propLoss - .085*power) : 0
}
