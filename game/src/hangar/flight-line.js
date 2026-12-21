import {text,box,bar,button,brand,muted,white,cyan,amber,stroke} from '../cockpit/instruments.js'
import {fleet,fronts} from './airframes.js'
import {routes} from './sorties.js'
import {kits} from './anti-ice-refits.js'
import {two} from '../math.js'

export function hangar(s,sel,bests) {
  box(22,22,327,676)
  brand(47,56)
  text('POLAR AIR SERVICE',328,57,11,muted,700,'right')
  stroke([43,84,328,84],'#2b4861')
  text('01    AIRFRAME',43,108,13,cyan)
  text(s.frame.span+' m  /  '+s.frame.thrust+' N',328,108,13,muted,600,'right',true)
  fleet.forEach((f,i)=>{
    button('p'+i,f.name,43+i%2*145,128+Math.floor(i/2)*39,139,33,sel.plane===i)
  })
  text('02    FIELD REFITS',43,227,13,cyan)
  text(sel.slots.length+' / 4  FITTED',328,227,12,amber,700,'right')
  kits.forEach(([name,kg],i)=>{
    const active = sel.slots.includes(i)
    button('k'+i,(active?'✓  ':'')+name,43+i%2*145,246+Math.floor(i/2)*30,139,26,active,cyan,12)
  })
  text(sel.tip || 'Select up to four kits. Click again to remove.',43,493,12,muted)
  stroke([43,514,328,514],'#2b4861')
  const margin = Math.round(100*(1-s.mass/(s.frame.area*106)) + (s.kit(7)?8:0)+(s.kit(8)?10:0))
  const metrics = [
    ['Takeoff mass',s.mass.toFixed(0)+' kg',s.mass/1750,amber],
    ['Fuel reserve',s.fuel+' L',s.fuel/92,cyan],
    ['Ice tolerance',margin+' %',margin*.01,white]
  ]
  metrics.forEach(([label,value,f,color],i)=>{
    const y = 541+i*52
    text(label,43,y,14,white)
    text(value,327,y,16,color,700,'right',true)
    bar(43,y+16,284,f,color)
  })

  box(993,22,265,676)
  text('03    SORTIE BOARD',1013,55,13,cyan)
  text(routes.length,1236,55,17,white,700,'right',true)
  routes.forEach((job,i)=>{
    const y = 76+i*27.5
    const selected = sel.route===i
    button('r'+i,'',1011,y,229,24,selected)
    text(two(i+1),1024,y+12,13,selected?'#0c4658':muted,700,'left',true)
    text(job.name,1057,y+12,13,selected?'#061429':white)
    text(bests[i]?'★':(job.start/1000).toFixed(1)+'k',1228,y+12,13,selected?'#0c4658':amber,600,'right',true)
  })
  text('04    WEATHER FRONT',1013,589,13,cyan)
  fronts.forEach((f,i)=>{
    button('w'+i,f.name,1011+i%2*117,611+Math.floor(i/2)*36,112,30,s.weather===i,cyan,12)
  })

  box(369,22,604,69)
  text('HANGAR   /   72° N',389,44,12,cyan)
  text(s.frame.name.toUpperCase()+'    ·    '+s.front.name,389,69,18)
  button('prev','↶',856,39,45,35)
  button('next','↷',909,39,45,35)
  box(369,568,604,130)
  text('MISSION  '+two(sel.route+1)+'    /    '+s.job.order[0].toUpperCase(),391,596,13,amber)
  text(s.job.name,390,627,28,white,780)
  text(s.job.order[1]+'   ·   '+s.job.length+' m strip',391,665,14,muted)
  button('start','FLY    ↗',788,588,164,61,true,amber,21)
  text('ENTER    /    H  HELP',869,673,12,muted,700,'center')
}
