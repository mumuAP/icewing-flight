import assert from 'node:assert/strict'
import THREE from '../game/vendor/three.min.js'
import {launch} from '../game/src/physics/flight-state.js'
import {choose} from '../game/src/decisions/icing-dilemma.js'
import {engine} from '../game/src/physics/deice-bleed-air-fuel.js'
import {polar} from '../game/src/physics/asymmetric-ice-stall.js'
import {contact} from '../game/src/physics/ice-strip-rollout.js'
import {routes} from '../game/src/hangar/sorties.js'
import {fleet,fronts} from '../game/src/hangar/airframes.js'
import {kits} from '../game/src/hangar/anti-ice-refits.js'

globalThis.THREE = THREE
const {tick} = await import('../game/src/physics/tick.js')
const selection = {plane:0,weather:0,route:0,slots:[0,2,3]}
const stick = {yaw:0,pitch:0,roll:0,power:0,brake:false,action:true}
const dt = 1/60

function testIce() {
  const s = launch(selection)
  s.rho = 1.28
  const clean = polar(s,.09)
  const stall = s.stall
  const weight = s.massNow
  s.iceMm.left = 14.2
  const dirty = polar(s,.09)
  assert.ok(s.stall>stall)
  assert.ok(s.massNow>weight)
  assert.ok(s.wingDrop>0)
  assert.ok(dirty.lift<clean.lift)
  assert.ok(dirty.drag>clean.drag)
  s.iceMm.right = 14.2
  polar(s,.09)
  assert.equal(s.wingDrop,0)
  polar(s,.3)
  assert.ok(s.separated>0)
  s.moisture = .35
  const normal = engine(s,1)
  const flow = s.flow
  s.heat = true
  const heated = engine(s,1)
  assert.ok(heated<normal)
  assert.ok(s.flow>flow)
  assert.ok(s.iceMm.left<14.2)
  s.fuel = 0
  assert.equal(engine(s,1),0)
  assert.equal(s.bingo,true)
}

function testResponses() {
  for (let i=0;i<3;i++) {
    const s = launch(selection)
    s.fuel = 13
    tick(s,stick,dt)
    assert.equal(s.decision,'BINGO FUEL')
    choose(s,i)
    assert.ok(s.penalty>0)
    if (i===0) assert.ok(s.climbEnd>s.t)
    if (i===1) assert.ok(s.surge>0)
    if (i===2) assert.equal(s.strip,s.job.spare)
    const choice = s.choice
    choose(s,(i+1)%3)
    assert.equal(s.choice,choice)
  }
}

function testGear() {
  const tests = [
    [0,0,-6,35,'Hard landing'],
    [0,0,-1,15,'Stall'],
    [0,.5,-1,30,'Wing strike'],
    [115,0,-1,30,'Off strip'],
    [0,0,-1,30,'']
  ]
  for (const [x,bank,sink,speed,cause] of tests) {
    const s = launch(selection)
    s.pos.set(x,1.5,-25)
    s.velocity.set(0,sink,-speed)
    s.airspeed = speed
    s.roll = bank
    for (let k=0;k<1500&&!s.finished;k++) contact(s,stick,dt)
    assert.equal(s.failure,cause)
    assert.equal(s.contact.sink,sink)
  }
}

function run(config,decision=1) {
  const s = launch(config)
  for (let k=0;k<15000&&!s.finished;k++) {
    if (s.decision && !s.choice && s.t>=18) choose(s,decision)
    tick(s,stick,dt)
    assert.ok(Number.isFinite(s.pos.y))
    assert.ok(s.fuel>=0)
    assert.ok(Math.abs(s.attitude.length()-1)<1e-6)
  }
  assert.ok(s.finished)
  assert.ok(s.decision)
  assert.ok(s.history.length>10)
  assert.ok(s.trace.length===s.history.length)
  assert.ok(Number.isFinite(s.score))
  return s
}

testGear()
testIce()
testResponses()
for (const [id] of kits.entries()) {
  const s = launch({...selection,slots:[id]})
  assert.equal(s.load,s.job.kg+kits[id][1])
}
const outcomes = new Map()
for (const [route] of routes.entries()) {
  for (const [plane] of fleet.entries()) {
    for (const [weather] of fronts.entries()) {
      const s = run({...selection,route,plane,weather})
      const outcome = s.failure || s.grade
      outcomes.set(outcome,(outcomes.get(outcome)||0)+1)
      if (plane===0 && weather===0) {
        assert.equal(s.failure,'')
        assert.equal(s.delivered,true)
      }
    }
  }
}
console.log('192 guided flights with the same heat schedule',Object.fromEntries(outcomes))
for (const choice of [0,2]) {
  const s = run(selection,choice)
  console.log(s.choice,s.failure||s.grade,s.contact.offset.toFixed(1),s.contact.long.toFixed(1))
}
