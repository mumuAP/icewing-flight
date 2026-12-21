import {fleet,fronts} from './airframes.js'
import {routes} from './sorties.js'

export const kits = [
  ['De-ice boots', 24, '2× wing shedding'],
  ['Heated prop', 13, 'Recover thrust in ice'],
  ['Ski gear', 34, 'Tolerates harder landings'],
  ['Ferry tank', 28, '+22 L usable fuel'],
  ['Searchlight', 14, 'Wider rescue scan'],
  ['Hot screen', 11, 'Keeps the glass clear'],
  ['Tail heater', 12, 'Faster tail thaw'],
  ['Vortex fins', 15, 'Raise critical angle'],
  ['Ice coating', 18, 'Slower accretion'],
  ['Brake claws', 21, 'Shorter ground roll'],
  ['Cargo pod', 40, 'Bonus freight +150 pts'],
  ['Turbo kit', 26, '14% more thrust'],
  ['Heat recovery', 15, '25% less heater fuel'],
  ['Crossfeed', 19, 'Halve asymmetric accretion'],
  ['Relay antenna', 8, 'Extend beacon range to 185 m'],
  ['Flap seals', 11, 'More lift with flaps down']
]

export function dispatch(selection) {
  const {plane,weather,route,slots} = selection
  const frame = fleet[plane]
  const job = routes[route]
  const kit = id => slots.includes(id)
  const fuel = frame.tank + (kit(3) ? 22 : 0)
  const load = job.kg + slots.reduce((m,i)=>m+kits[i][1],0)
  const mass = frame.dry + load + fuel*.74
  const fittings = slots.join('-')
  return {frame,job,front:fronts[weather],weather,plane,kit,fuel,load,mass,fittings}
}
