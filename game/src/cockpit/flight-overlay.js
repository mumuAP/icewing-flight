import {text,box,bar,button,brand,white,muted,cyan,amber,red,stroke} from './instruments.js'
import {radar} from './fjord-radar.js'
import {choices} from '../decisions/icing-dilemma.js'
import {deg,two,clamp} from '../math.js'

export function iceBars(s,x,y,w) {
  const values = [s.iceMm.left,s.iceMm.right,s.iceMm.tail,s.iceMm.glass]
  values.forEach((mm,i)=>{
    const yy = y+i*24
    const col = mm>7?red:mm>3?amber:cyan
    text(['L','R','T','G'][i],x,yy,13,muted,700)
    bar(x+18,yy-2,w-74,mm/12,col)
    text(mm.toFixed(1),x+w,yy,15,col,700,'right',true)
  })
}
function dilemma(s) {
  box(1010,437,246,255)
  text('◆   '+s.decision,1027,462,15,amber,750)
  text('Choose a response',1028,487,13,muted)
  choices.forEach((choice,i)=>{
    const y = 506+58*i
    button('d'+i,'',1025,y,216,51)
    text('0'+(i+1),1035,y+24,16,cyan,700,'left',true)
    text(choice,1064,y+16,13)
    text(['Fuel burn   /   −45','Heat boost   /   −80','Short strip   /   −180'][i],1064,y+35,12,muted)
  })
}

export function overlay(s,cockpit,replay) {
  const hdg = Math.round((s.heading*deg+360)%360)%360
  box(24,22,266,69)
  brand(43,45)
  text(two(s.job.id+1)+'    /    '+s.job.name.toUpperCase(),42,73,13,muted)
  box(378,22,524,69)
  const data = [
    ['IAS',Math.round(s.airspeed*1.944),'KT'],
    ['ALT',Math.round(s.pos.y),'M'],
    ['HDG',String(hdg).padStart(3,'0'),'°'],
    ['V/S',s.velocity.y.toFixed(1),'M/S']
  ]
  data.forEach(([key,v,unit],i)=>{
    const x = 397+128*i
    text(key+'   '+unit,x,40,11,muted)
    text(v,x,68,26,i===2?cyan:white,700,'left',true)
  })
  box(982,22,274,69)
  text(s.job.type<4 && !s.delivered?s.job.order[0].toUpperCase():s.strip===s.job.spare?'ALTERNATE':'FINAL APPROACH',999,43,13,cyan)
  const range = !s.delivered && s.job.type<4?s.range:s.distance
  const missed = !s.delivered && s.job.type<4 && s.pos.z<s.job.mark-210
  const order = s.delivered?'LAND':missed?'MISSED   /   LAND':s.job.order[1]
  text((s.delivered?'✓   ':'')+Math.round((missed?s.distance:range)||0)+' m   /   '+order,999,70,13)
  if (!cockpit) {
    box(24,113,183,151)
    text('ICE    /    MM',41,136,13,white)
    text(Math.round(s.temp)+'°C',190,136,14,cyan,700,'right',true)
    iceBars(s,42,167,148)
    box(24,570,254,122)
    text('FUEL',42,593,12,muted)
    text(s.fuel.toFixed(1)+' L',260,593,17,s.bingo?red:white,700,'right',true)
    bar(42,613,218,s.fuel/(s.frame.tank+(s.kit(3)?22:0)),amber)
    text('THR '+Math.round(s.throttle*100)+'%     FLAPS '+s.flaps*15+'°',42,642,14)
    text('STALL '+Math.round(s.stall*1.944)+' KT    '+(s.heating?'HEAT ON':'HEAT OFF'),42,672,14,s.heating?cyan:muted)
    radar(s,1189,181,65)
    box(311,646,658,46)
    text('G  '+(s.guide?'GUIDED':'MANUAL')+'     C  COCKPIT     F  FLAPS     E  HEAT     P  PAUSE     H  HELP',640,669,14,white,650,'center')
  }
  if (s.lock && !s.contact) {
    const x = 640+clamp(s.cross*1.5,-65,65)
    const y = 253-clamp(s.glide*3,-33,33)
    stroke([x-10,y,x,y-7,x+10,y,x,y+7,x-10,y],cyan,2)
    stroke([621,253,631,253,649,253,659,253],white,2)
  }
  let alert = s.messageEnd>s.t && !cockpit?s.notice:''
  if (s.bingo && !alert) alert = 'BINGO FUEL   /   '+s.fuel.toFixed(1)+' L'
  if (s.climbing) alert = 'CLIMB   /   CLOUD TOP '+Math.round(s.ceiling)+' M'
  if (s.available && !s.delivered && s.job.type<4) alert = 'HOLD SPACE   /   '+s.job.order[2]+'   '+s.link.toFixed(1)+' s'
  if (s.airspeed < s.stall+1 && !s.contact) alert = 'STALL   /   NOSE DOWN  +  POWER'
  if (s.contact) alert = s.brake?'BRAKING':'HOLD B  /  BRAKE'
  if (replay) alert = '▶   FLIGHT RECORDER    /    ESC TO EXIT'
  if (alert) {
    box(447,108,386,37)
    text(alert,640,126,14,amber,700,'center')
  }
  if (!replay && s.decision && !s.choice && !s.contact) dilemma(s)
}
