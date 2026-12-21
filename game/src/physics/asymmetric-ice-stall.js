import {clamp,rad} from '../math.js'

// Each half-wing sees a different incidence during roll.
export function section(ice,alpha,s) {
  const limit = (15 + (s.kit(7)?2:0) - .25*ice)*rad
  const slope = 4.9*(1-.012*ice)
  const base = .41 + s.flaps*(s.kit(15)?.27:.23)
  const peak = (base + 4.9*limit)*(1-.012*ice)
  const separation = clamp((alpha-limit)/.16)
  const cl = clamp(base*(1-.012*ice) + alpha*slope,-.92,peak)
  return {lift:cl*(1-.63*separation),peak,separation}
}

export function polar(s,alpha) {
  const ice = s.iceMm
  const twist = s.rates.z*s.frame.span/(4*Math.max(12,s.airspeed))
  const port = section(ice.left,alpha+twist,s)
  const starboard = section(ice.right,alpha-twist,s)
  s.massNow = s.mass - .74*(s.frame.tank+(s.kit(3)?22:0)-s.fuel)
    + 1.7*(ice.left+ice.right) + .55*ice.tail + .19*ice.glass
    - (s.released?s.job.kg:0)
  const maxLift = Math.min(port.peak,starboard.peak)
  s.stall = Math.sqrt(2*s.massNow*9.81/(s.rho*s.frame.area*maxLift))
  s.separated = Math.max(port.separation,starboard.separation)
  s.firstWing = port.separation>=starboard.separation?'left':'right'
  s.wingDrop = (starboard.lift-port.lift)*2.9
  const lift = (port.lift + starboard.lift)*.5
  const drag = .043 + .059*lift*lift + .018*s.flaps + .0032*(ice.left+ice.right)
    + .001*ice.tail + .23*s.separated + (s.kit(2)?.007:0)
  return {lift,drag}
}
