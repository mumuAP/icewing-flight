import {box,button,text,stroke,brand,cyan,amber,red,muted,white} from '../cockpit/instruments.js'
import {finding} from './landing-grade.js'
import {plot} from './flight-recorder.js'

export function debrief(s,best) {
  const c = s.contact
  box(28,26,472,668,'#06152af5',15,'#405b78')
  brand(55,61)
  button('details','FLIGHT INVESTIGATION   ›',279,44,195,34)
  stroke([52,91,474,91],'#345069')
  text(s.job.name.toUpperCase()+'    /    '+s.frame.name,54,117,14,cyan)
  text(s.grade,52,163,44,s.failure?red:amber,800)
  text(s.score+' PTS',472,158,24,white,800,'right',true)
  text('BEST  '+best,472,186,13,muted,700,'right',true)
  text(s.failure || (s.delivered?'Delivery confirmed':'Objective missed'),54,211,17,white)
  text(finding(s),54,240,14,muted)
  const metrics = [
    ['L / R ICE',s.iceMm.left.toFixed(1)+' / '+s.iceMm.right.toFixed(1)+' mm'],
    ['STALL MARGIN',c.margin.toFixed(1)+' m/s'],
    ['VERTICAL',c.sink.toFixed(1)+' m/s'],
    ['BANK',c.roll.toFixed(1)+'°'],
    ['OFFSET',c.offset.toFixed(1)+' m'],
    ['ROLL',s.run.toFixed(0)+' m']
  ]
  metrics.forEach(([k,v],i)=>{
    const x = 54+(i%3)*145
    const y = 282+Math.floor(i/3)*60
    text(k,x,y,12,muted)
    text(v,x,y+23,17,white,700,'left',true)
  })
  text('FLIGHT RECORDER     /     '+s.t.toFixed(1)+' SEC',54,408,13,cyan)
  plot(s,53,428,420,118)
  text((s.choice || 'NO RESPONSE')+'    /    −'+s.penalty+' PTS',54,574,13,amber)
  text('FUEL '+c.fuel.toFixed(1)+' L   ·   STALL '+c.stall.toFixed(1)+' m/s',54,601,14,muted)
  button('replay','▶   REPLAY',53,631,139,42,true,cyan,15)
  button('restart','RETRY',203,631,122,42)
  button('home','HANGAR',336,631,137,42)
}

export function analysis(s) {
  const log = s.log
  const gate = log.gate
  box(28,26,472,668,'#06152afa',15,'#405b78')
  text('Pilot log',52,65,29,white,800)
  button('details','‹    SUMMARY',326,46,146,38)
  text('POINTS     /     '+s.score,54,114,14,cyan)
  const rows = [...s.breakdown.rewards,...s.breakdown.costs]
  rows.forEach(([name,value],i)=>{
    const loss = i>=s.breakdown.rewards.length
    const y = 149+i*25
    const sign = loss?'−':'+'
    text(name,54,y,14,white)
    text(sign+value,469,y,15,loss?amber:cyan,700,'right',true)
  })
  stroke([54,426,470,426],'#36516c')
  text(s.failure?'HULL LOSS   /   POINTS VOID':'APPROACH LOG',54,452,13,s.failure?red:cyan)
  const f = n=>n.toFixed(1)
  const figures = [
    ['Peak ice',f(log.peak)+' mm at '+f(log.peakTime)+' s'],
    ['Largest L / R difference',f(log.maxSplit)+' mm'],
    ['Minimum stall margin',f(log.minMargin)+' m/s'],
    ['Manual / heated',f(log.manual)+' s / '+f(log.hot)+' s'],
    ['300 m lateral error',gate?f(gate.cross)+' m':'No crossing'],
    ['300 m vertical error',gate?f(gate.glide)+' m':'No crossing']
  ]
  figures.forEach(([k,v],i)=>{
    const y = 489+i*31
    text(k,54,y,14,muted)
    text(v,470,y,15,white,700,'right',true)
  })
}
