import {c,box,text,amber,cyan,muted,white,red,stroke} from './instruments.js'
import {horizon,dial} from './attitude-indicator.js'
import {canopy} from './frosted-canopy.js'
import {iceBars} from './flight-overlay.js'
import {radar} from './fjord-radar.js'
import {deg} from '../math.js'

export function gauges(s) {
  c.clearRect(0,0,1280,224)
  box(80,65,182,139,'#051020',9,'#526473')
  text('ICE   /   MM',99,84,13,cyan)
  iceBars(s,99,109,144)
  const lamps=[
    ['WING ICE',Math.max(s.iceMm.left,s.iceMm.right)>2,amber],
    ['DE-ICE',s.heating,cyan],
    ['ILS LOCK',s.lock,cyan],
    ['STALL',s.airspeed<s.stall+1 && !s.contact,red]
  ]
  lamps.forEach(([name,on,color],i)=>{
    const x=392+i*125
    c.shadowColor=color
    c.shadowBlur=on?11:0
    box(x,14,112,23,on?color:'#283748',4)
    c.shadowBlur=0
    text(name,x+56,26,13,on?'#081626':muted,800,'center')
  })
  dial(346,126,57,'IAS',s.airspeed*1.944,150,'KT')
  dial(482,126,58,'ALT',s.pos.y,450,'M')
  horizon(s,640,126,73)
  dial(798,126,58,'FUEL',s.fuel,95,'L',s.bingo?red:amber)
  radar(s,935,126,60)
  box(1022,65,180,139,'#061322',9,'#425168')
  const rows=[['THR',Math.round(s.throttle*100)+' %'],['FLAPS',s.flaps*15+'°'],
    ['V/S',s.velocity.y.toFixed(1)+' M/S'],['FLOW',s.flow.toFixed(2)+' L/S']]
  rows.forEach(([key,val],i)=>{
    text(key,1038,86+i*30,13,muted)
    text(val,1185,86+i*30,15,cyan,700,'right',true)
  })
}
export function dashboard(s) {
  canopy(s)
  const hdg=(s.heading*deg+360)%360
  for(let i=-5;i<=5;i++){
    const x=640+i*14-(hdg%1)*14
    stroke([x,6,x,i%5?10:14],white,1)
  }
  text(String(Math.round(hdg)%360).padStart(3,'0')+'°',640,26,18,amber,700,'center',true)
}
