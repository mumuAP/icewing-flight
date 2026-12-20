import {box,circle,text,amber,cyan,muted,white,button,red} from './instruments.js'
import {horizon,dial} from './attitude-indicator.js'
import {canopy} from './frosted-canopy.js'
import {iceBars} from './flight-overlay.js'
import {radar} from './fjord-radar.js'

export function dashboard(s) {
  canopy(s)
  box(0,508,1280,230,'#101d30',0)
  box(261,468,758,250,'#061124',28,'#44556b')
  for (const x of [15,243,1037,1265]) {
    for (const y of [524,704]) circle(x,y,4,'#516071','#030712',2)
  }
  box(25,535,208,161,'#051020',7,'#384e69')
  text('AIRFRAME ICE    /    MM',41,556,13,cyan)
  iceBars(s,42,585,169)
  const lamps = [
    ['WING ICE',Math.max(s.iceMm.left,s.iceMm.right)>2,amber],
    ['DE-ICE ON',s.heating,cyan],
    ['ILS LOCK',s.lock,cyan],
    ['FLAPS',s.flaps,amber]
  ]
  lamps.forEach(([name,on,color],i)=>{
    const x = 325+i*160
    box(x,484,149,27,on?color:'#1a2b41',4)
    text(name,x+74,498,13,on?'#0b1b26':muted,800,'center')
  })
  dial(350,612,63,'IAS',s.airspeed*1.944,150,'KT')
  dial(495,612,60,'ALT',s.pos.y,450,'M')
  horizon(s,644,613,82)
  dial(794,612,58,'FUEL',s.fuel,95,'L',s.bingo?red:amber)
  radar(s,933,612,70)
  text('ENGINE    /    '+Math.round(s.throttle*100)+'%',1060,548,14)
  text('FLOW   '+s.flow.toFixed(2)+' L/S',1060,575,14,muted,600,'left',true)
  button('heat',s.heating?'E    HEAT ON':'E    HEAT OFF',1056,601,185,36,s.heating)
  button('view','C    CHASE VIEW',1056,648,185,36)
}
