import {points} from './airmanship.js'

export function conclude(s,cause) {
  const c = s.contact
  s.finished = true
  s.failure = cause
  s.run = Math.max(0,s.strip.z-s.pos.z-c.long)
  if (s.job.type===4) s.delivered = c.fuel>=12
  if (s.job.type===5) s.delivered = s.run+c.long<=240
  s.breakdown = points(s)
  s.score = s.breakdown.total
  s.grade = cause ? 'Hull loss' : s.score>=920 ? 'S · Gold' :
    s.score>=760 ? 'A · Silver' : s.score>=600 ? 'B · Bronze' : 'C · Safe'
}

export function finding(s) {
  const c = s.contact
  const f = n=>n.toFixed(1)
  const ice = c.worst<.05 ? 'Clean wings' : c.side+' ice '+f(c.worst)+' mm'
  if (s.failure==='Stall') return c.side+' wing '+f(c.worst)+' mm · '+f(-c.margin)+' m/s below stall.'
  if (s.failure==='Wing strike') return f(c.roll)+'° bank at contact · '+ice+'.'
  if (s.failure==='Overrun') return 'Ran '+f(s.run)+' m after a '+f(c.speed)+' m/s approach.'
  if (s.failure) return s.failure+' · '+f(c.sink)+' m/s vertical, '+f(c.drift)+' m/s drift.'
  return ice+' · '+(Math.abs(c.sink)<1.6?'soft':'firm')+' touchdown at '+f(c.sink)+' m/s.'
}
