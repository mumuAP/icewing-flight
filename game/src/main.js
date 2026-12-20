import {landscape} from './world/polar-renderer.js'
import {launch,callout} from './physics/flight-state.js'
import {tick} from './physics/tick.js'
import {choose} from './decisions/icing-dilemma.js'
import {controls} from './controls.js'
import {prime,sound} from './engine-audio.js'
import {hangar} from './hangar/flight-line.js'
import {kits} from './hangar/anti-ice-refits.js'
import {clear,text,box,amber} from './cockpit/instruments.js'
import {dashboard} from './cockpit/deice-panel.js'
import {overlay} from './cockpit/flight-overlay.js'
import {manual} from './cockpit/field-manual.js'
import {debrief,analysis} from './investigator/debrief.js'
import {clamp,rad} from './math.js'

const render = landscape()
const selection = {plane:0,route:0,weather:0,slots:[0,2,3]}
const read = controls(command)
let bests = {}
try {
  bests = JSON.parse(localStorage.getItem('icewing.best') || '{}')
} catch {}
let page = 'hangar'
let s,orbit=0,help=false,muted=false,view='chase',rate=1,playhead=0
let previous=0,balance=0
function park() {
  s = launch(selection)
  s.pos.set(0,2.36,-78)
  s.velocity.setScalar(0)
  s.throttle = 0
  page = 'hangar'
  help = false
  orbit = 0
}
park()

function prepare(id) {
  const i = Number(id.slice(1))
  if (id==='start') {
    prime()
    page = 'flight'
    s = launch(selection)
    view = 'chase'
    rate = 1
    balance = 0
    return
  }
  if (id==='prev' || id==='next') {
    orbit += id==='prev' ? -.43 : .43
    return
  }
  if (id.startsWith('k')) {
    const slots = selection.slots
    const [name,kg,desc] = kits[i]
    selection.tip = desc+'   ·   +'+kg+' kg'
    if (slots.includes(i)) slots.splice(slots.indexOf(i),1)
    else if (slots.length<4) slots.push(i)
    else selection.tip = 'Four slots full. Remove a kit first.'
  } else if (/^[rpw]\d+$/.test(id)) {
    const key = {r:'route',p:'plane',w:'weather'}[id[0]]
    selection[key] = i
  } else return
  park()
}

function command(id) {
  if (id==='home') return park()
  if (id==='mute') muted = !muted
  if (id==='blur') {
    if (page==='flight') help = true
    return
  }
  if (id==='escape' && page==='replay') {
    page = 'report'
    return
  }
  if (['escape','pause','close','help'].includes(id)) {
    help = !help
    return
  }
  if (help) return
  if (page==='hangar') return prepare(id)
  if (page==='report') {
    if (id==='details') s.details = !s.details
    if (id==='replay') {
      playhead = 0
      page = 'replay'
    }
    if (id==='restart' || id==='start') prepare('start')
    return
  }
  if (id==='view') view = view==='chase'?'cockpit':'chase'
  if (page!=='flight' || s.contact) return
  if (id==='rate') rate = rate===4?1:rate*2
  if (id==='guide') {
    s.guide = !s.guide
    s.manualFlaps = false
    if (s.guide) s.autoPower = true
    callout(s,s.guide?'DIRECTOR ON':'MANUAL CONTROL')
  }
  if (id==='power') {
    s.autoPower = !s.autoPower
    callout(s,s.autoPower?'AUTO THROTTLE':'MANUAL THROTTLE')
  }
  if (id==='heat') s.heat = !s.heat
  if (id==='flap') {
    s.manualFlaps = true
    s.flaps = (s.flaps+1)%3
  }
  if (id==='up' || id==='down') {
    s.guide = false
    s.trim = clamp(s.trim+(id==='up'?rad:-rad),-.3,.3)
    callout(s,'PITCH TRIM   '+Math.round(s.trim/rad)+'°')
  }
  if (/^d[012]$/.test(id)) choose(s,Number(id[1]))
}

function advance(elapsed) {
  if (page==='replay') {
    playhead += elapsed*2
    if (playhead>=s.t) page='report'
  }
  if (page!=='flight') return
  const input = read()
  balance += elapsed*rate
  while (balance>=1/60 && !s.finished) {
    tick(s,input,1/60)
    balance -= 1/60
  }
  if (s.finished) {
    page = 'report'
    orbit = 0
    const i = s.job.id
    bests[i] = Math.max(bests[i]||0,s.score)
    try {
      localStorage.setItem('icewing.best',JSON.stringify(bests))
    } catch {}
  }
}

function frame(now) {
  const elapsed = Math.min(.25,(now-previous)*.001)
  previous = now
  if (!help) advance(elapsed)
  const replay = page==='replay'
  const state = replay ? s.history.find(sample=>sample.t>=playhead) || s : s
  const flying = page==='flight' || replay
  sound(state,flying && !muted && !help)
  render(state,flying?view:page,orbit)
  clear()
  if (page==='hangar') hangar(s,selection,bests)
  if (page==='report') {
    if (s.details) analysis(s)
    else debrief(s,bests[s.job.id])
  }
  if (flying) {
    if (view==='cockpit') dashboard(state)
    overlay(state,view==='cockpit',replay)
    if (rate>1 && !replay) {
      box(606,154,68,26)
      text('× '+rate,640,167,14,amber,700,'center')
    }
  }
  if (help) manual(s)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
