import {callout} from '../physics/flight-state.js'

export const choices = ['CLIMB ABOVE CLOUD','FIRE DE-ICE','DIVERT ICE STRIP']
export function alertPilot(s) {
  if (s.contact || s.choice) return
  if (s.decision && !s.bingo) return
  const mm = Math.max(s.iceMm.left,s.iceMm.right)
  if (s.bingo || mm>=3.6 || s.t>=12) {
    s.decision = s.bingo ? 'BINGO FUEL' : mm>=3.6 ? 'WING ICE' : 'ICE FORECAST'
  }
}

export function choose(s,n) {
  if (!s.decision || s.choice || s.contact) return
  s.choice = choices[n]
  s.penalty = [45,80,180][n]
  if (n===0) {
    s.climbEnd = s.t+12
    s.guide = s.autoPower = true
    s.fuel = Math.max(0,s.fuel-3)
  } else if (n===1) {
    s.surge = 5
    s.heat = true
  } else {
    s.strip = s.job.spare
    s.guide = s.autoPower = true
  }
  callout(s,s.choice+'   /   −'+s.penalty+' PTS')
}
