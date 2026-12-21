import {sky} from './aurora-blizzard-sky.js'
import {cabin} from '../cockpit/cabin-frame.js'
import {frontLayer} from './freezing-front.js'
import {mountains} from './fjord-glacier-terrain.js'
import {sea} from './pack-ice.js'
import {sector} from './patrol-sector.js'
import {squall} from './local-weather.js'
import {aircraft} from '../aircraft/bush-plane.js'
import {position} from './camera-rig.js'
import {group} from './mesh-workshop.js'

function contactShadow(scene) {
  const pad=document.createElement('canvas')
  pad.width=pad.height=512
  const ctx=pad.getContext('2d')
  ctx.filter='blur(9px)'
  ctx.fillStyle='#091c30'
  for(const [x,y,w,h] of [[256,225,207,34],[256,260,31,135],[256,367,79,21],[213,219,16,45],[299,219,16,45]]) {
    ctx.beginPath()
    ctx.ellipse(x,y,w,h,0,0,Math.PI*2)
    ctx.fill()
  }
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(15,15),new THREE.MeshBasicMaterial({
    map:new THREE.CanvasTexture(pad),opacity:.69,transparent:true,depthWrite:false
  }))
  shadow.rotation.x=-Math.PI/2
  scene.add(shadow)
  return shadow
}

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
  const reflect=sea(scene)
  mountains(scene)
  const weather = squall(scene)
  const fronts = frontLayer(scene)
  const shadow=contactShadow(scene)
  let assets,model,update,signature
  return (s,mode,orbit)=>{
    const key = [s.job.id,s.plane,s.fittings].join('/')
    if (key!==signature) {
      if (assets) {
        const resources=new Set()
        assets.traverse(n=>{
          if(n.isInstancedMesh) n.dispose()
          if(n.geometry) resources.add(n.geometry)
          if(n.material) resources.add(n.material)
          if(n.material?.map) resources.add(n.material.map)
        })
        resources.forEach(r=>r.dispose())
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
    frame.visible = false
    shadow.visible = s.pos.y<14
    shadow.position.set(s.pos.x-.46,.79,s.pos.z+.53)
    shadow.scale.x=s.frame.span/12
    shadow.material.opacity=.68*Math.min(1,(14-s.pos.y)/10)
    position(cam,s,mode,orbit)
    dome(cam,s)
    weather(s,cam)
    fronts(cam,s)
    reflect(renderer,cam)
    frame.visible=!plane.visible
    if(frame.visible) frame.refresh(s)
    renderer.render(scene,cam)
  }
}
