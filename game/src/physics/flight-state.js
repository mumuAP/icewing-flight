import {vec} from '../math.js'
import {dispatch} from '../hangar/anti-ice-refits.js'
import {newLog} from '../investigator/airmanship.js'

export function launch(selection) {
  const manifest = dispatch(selection)
  const {job,front} = manifest
  const height = 2 + job.start*.105
  return {
    ...manifest,
    pos: vec(job.x,height,job.start),
    velocity: vec(front.wind,-4.6,-46),
    attitude: new THREE.Quaternion(),
    rates: vec(0,0,0),
    wind: vec(front.wind,0,0),
    iceMm: {left:0,right:0,tail:0,glass:0},
    t:0, throttle:.38, flaps:0, heat:false, surge:0,
    strip:job.strip, guide:true, autoPower:true,
    roll:0, pitch:0, heading:0, airspeed:46, stall:24,
    cross:0, ceiling:226, decision:'', penalty:0, trim:0,
    link:0, delivered:false, released:false,
    contact:null, finished:false, history:[], trace:[], log:newLog(),
    brake:false, overlay:'', notice:'', messageEnd:0
  }
}

export function callout(s,msg) {
  s.notice = msg
  s.messageEnd = s.t + 3
}
