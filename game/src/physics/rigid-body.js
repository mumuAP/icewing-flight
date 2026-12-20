import {clamp,angle,vec} from '../math.js'
import {guidance} from './approach-director.js'
import {polar} from './asymmetric-ice-stall.js'
import {sampleFront} from './fjord-katabatic-wind.js'
import {engine} from './deice-bleed-air-fuel.js'

const axes = new THREE.Euler(0,0,0,'YXZ')
const delta = new THREE.Quaternion()
export function fly(s,input,dt) {
  sampleFront(s)
  const q = s.attitude
  const air = s.velocity.clone().sub(s.wind)
  const body = air.clone().applyQuaternion(q.clone().invert())
  s.airspeed = Math.max(.1,air.length())
  s.alpha = Math.atan2(-body.y,-body.z)
  s.rho = 1.28*Math.exp(-s.pos.y/9000)
  s.qArea = .5*s.rho*s.airspeed**2*s.frame.area
  const thrust = engine(s,dt)
  const {lift,drag} = polar(s,s.alpha)
  s.cd = drag
  const target = guidance(s)
  const {rates:r} = s
  const authority = clamp(s.airspeed/29,.16,1)
  const bank = s.guide ? target.bank : -input.roll*1.32
  const pitch = s.guide ? target.pitch : input.pitch*.54+s.trim
  const beta = Math.asin(clamp(body.x/s.airspeed,-1,1))
  const tail = 1-.019*s.iceMm.tail
  const coordinated = 9.81*Math.sin(s.roll)/Math.max(15,s.airspeed)
  // Spring-centred controls, with angular momentum on all three axes.
  const elevator = clamp(angle(pitch-s.pitch)*11,-5,5)
  const rudder = coordinated - input.yaw*.57 - beta*2.1
  r.x += dt*(elevator*tail*authority - 5.2*r.x - s.separated*.75)
  r.y += dt*(4*tail*authority*rudder - 4*r.y)
  r.z += dt*(7*authority*angle(bank-s.roll) - 3.8*r.z + s.wingDrop)
  const omega = r.length()
  if (omega>0) q.multiply(delta.setFromAxisAngle(r.clone().normalize(),omega*dt)).normalize()
  axes.setFromQuaternion(q)
  s.pitch = axes.x
  s.roll = axes.z
  s.heading = -axes.y
  const right = vec(1,0,0).applyQuaternion(q)
  const normal = right.clone().cross(air).normalize()
  const force = vec(0,0,-thrust).applyQuaternion(q)
  force.addScaledVector(normal,lift*s.qArea)
  force.addScaledVector(air,-drag*s.qArea/s.airspeed)
  force.addScaledVector(right,-.38*beta*s.qArea)
  s.velocity.addScaledVector(force,dt/s.massNow)
  s.velocity.y -= 9.81*dt
  s.pos.addScaledVector(s.velocity,dt)
}
