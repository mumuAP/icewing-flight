import {field,light} from './runway-lights.js'
import {station} from './research-outpost.js'
import {group,box,drum} from './mesh-workshop.js'

export function sector(scene,job) {
  const set = group(scene)
  field(set,job.strip)
  field(set,job.spare)
  station(set,128,-150)
  const target = group(set,0,0,job.mark)
  box(target,0xc9ebff,0,0,0,62,.9,58)
  box(target,0xf65415,0,4,0,13,8,11)
  drum(target,0x122446,0,12,0,.83,24,.83)
  light(target,0,25,0,49)
  const cargo = group(set)
  box(cargo,0xff5b18,0,0,0,2,2,2)
  drum(cargo,0xffffff,0,4,0,3,.35,3)
  return s=>{
    cargo.visible = !!s.parcel
    if (s.parcel) cargo.position.copy(s.parcel)
  }
}
