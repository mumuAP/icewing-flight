import {sky} from './aurora-blizzard-sky.js'
import {cabin} from '../cockpit/cabin-frame.js'
import {frontLayer} from './freezing-front.js'
import {mountains} from './fjord-glacier-terrain.js'
import {sea} from './pack-ice.js'
import {sector} from './patrol-sector.js'
import {squall} from './local-weather.js'
import {aircraft} from '../aircraft/bush-plane.js'
import {position} from './camera-rig.js'
import {oval,group} from './mesh-workshop.js'

export function landscape() {
  const renderer = new THREE.WebGLRenderer({canvas:document.querySelector('#world'),antialias:true})
  const cam = new THREE.PerspectiveCamera(52,16/9,.12,9900)
  const scene = new THREE.Scene()
  scene.add(cam)
  const frame = cabin(cam)
  const sun = new THREE.DirectionalLight(0xffebda,2.1)
  sun.position.set(80,120,-45)
  scene.add(sun,new THREE.HemisphereLight(0xd3eeff,0x8997df,1.93))
  scene.fog = new THREE.FogExp2(0x8fb6db,.00034)
  const dome = sky(scene)
  sea(scene)
  mountains(scene)
  const weather = squall(scene)
  const fronts = frontLayer(scene)
  const shadow = oval(scene,0x1a3148,0,.72,0,5.3,.035,1.18)
  let assets,model,update,signature
  return (s,mode,orbit)=>{
    const key = [s.job.id,s.plane,s.fittings].join('/')
    if (key!==signature) {
      if (assets) {
        assets.traverse(n=>{if(n.isInstancedMesh)n.dispose()})
        scene.remove(assets)
      }
      signature = key
      assets = group(scene)
      update = sector(assets,s.job)
      model = aircraft(assets,s)
    }
    scene.fog.density = 1.12/s.front.sight
    update(s)
    const plane = model(s)
    plane.visible = mode!=='cockpit'
    frame.visible = !plane.visible
    shadow.visible = s.pos.y<14
    shadow.position.set(s.pos.x,.73,s.pos.z)
    position(cam,s,mode,orbit)
    dome(cam,s)
    weather(s,cam)
    fronts(cam,s)
    renderer.render(scene,cam)
  }
}
