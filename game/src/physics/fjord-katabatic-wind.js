import {clamp} from '../math.js'

export function sampleFront(s) {
  const {x,y,z} = s.pos
  const gust = Math.sin(z*.019+s.t*.4) + .43*Math.cos(x*.045-s.t)
  const gale = s.weather === 3
  const exposure = clamp((y-1.7)/65)
  const core = Math.max(0,Math.sin((z+220)*.006))
  const ceiling = 226 + 25*Math.sin(z*.005)
  const mist = clamp((ceiling+18-y)/60)
  const down = gale ? -3.4*core : -.3*core
  s.wind.set(
    s.front.wind*(1+.22*gust)*(.28+.72*exposure),
    (down + gust*(gale?1.35:.32))*exposure,
    gust*(gale?3:.65)*exposure
  )
  s.ceiling = ceiling
  s.temp = s.front.temp - y*.006
  const thermal = clamp(1.16-Math.abs(s.temp+9)*.019,.72,1.1)
  s.moisture = s.front.water * (.22 + mist*(1.5+core)) * (.4+.6*exposure)*thermal
  s.inCloud = mist>.4 && core>.45
}
