import {text,box,bar,button,brand,white,muted,cyan,amber,red,stroke} from './instruments.js'
import {deg,two,clamp} from '../math.js'

export function iceBars(s,x,y,w,count=4) {
  const {left,right,tail,glass}=s.iceMm
  for(let i=0;i<count;i++) {
    const mm=[left,right,tail,glass][i],yy=y+i*21
    const col=mm>10?red:mm>3?amber:cyan
    text(['L','R','T','G'][i],x,yy,13,muted,700)
    bar(x+18,yy-2,w-74,mm/14,col)
    text(mm.toFixed(1),x+w,yy,15,col,700,'right',true)
  }
}
function dilemma(s) {
  box(1012,511,244,186,'#041529d9',12,'#64849b')
  text('◆   '+s.decision,1032,537,17,amber,750)
  text('DECIDE',1236,537,12,muted,700,'right')
  for(const [i,label] of ['CLIMB','DE-ICE','DIVERT'].entries()){
    const y=559+43*i
    button('d'+i,'',1026,y,216,36)
    text('0'+(i+1),1037,y+18,14,cyan,700,'left',true)
    text(label,1074,y+18,15)
    text('−'+[45,80,180][i],1226,y+18,13,muted,700,'right')
  }
}
export function overlay(s,cockpit,replay,rate) {
  const hdg=String(Math.round(s.heading*deg+360)%360).padStart(3,'0')
  const mission=!s.delivered && s.job.type<4 && s.pos.z>=s.job.mark-210
  const distance=Math.round((mission?s.range:s.distance)||0)
  let msg=(mission?s.job.order[2]:s.strip===s.job.spare?'DIVERT':'LAND')+'   '+distance+' M'
  if(s.t<4) msg='H   FLIGHT NOTES'
  if(s.available && mission) msg='SPACE   '+s.job.order[2]
  if(s.bingo) msg='BINGO FUEL'
  if(s.heating && !s.bingo && !(mission && s.available)) msg='HEAT   '+s.fuel.toFixed(1)+' L'
  if(s.airspeed<s.stall+1) msg='STALL   ↓   POWER'
  if(s.contact) msg=s.brake?'BRAKING':'B   BRAKE'
  if(replay) msg='REPLAY   /   ESC'
  if(!cockpit) {
    box(22,20,203,104,'#041429bd',10)
    brand(39,46)
    text('MM',206,47,12,muted,700,'right')
    iceBars(s,40,78,165,2)
    box(338,20,604,37,'#031223a8',18)
    const strip=[Math.round(s.airspeed*1.944)+' KT',hdg+'°',Math.round(s.pos.y)+' M',
      s.velocity.y.toFixed(1)+' M/S',msg]
    strip.forEach((v,i)=>text(v,[404,504,604,718,850][i],39,15,i===4?amber:i===1?cyan:white,700,'center',true))
    if(rate>1 && !replay) text('×'+rate,923,39,12,cyan,700,'center')
  } else {
    if(s.lock && !s.contact) {
      const x=640+clamp(s.cross*1.5,-65,65),y=258-clamp(s.glide*3,-33,33)
      stroke([x-10,y,x,y-7,x+10,y,x,y+7,x-10,y],cyan,2)
      stroke([621,258,631,258,649,258,659,258],white,2)
    }
    if(replay || mission || s.contact || s.bingo || rate>1) {
      box(547,66,186,28,'#04142999')
      text(msg+(rate>1 && !replay?'   ×'+rate:''),640,80,14,amber,700,'center')
    }
  }
  if(!replay && s.decision && !s.choice && !s.contact) dilemma(s)
}
