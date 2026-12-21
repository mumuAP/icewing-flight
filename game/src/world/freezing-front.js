import {clamp,dice} from '../math.js'
import {group} from './mesh-workshop.js'

function cloudTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')
  const random = dice(29)
  for (let j=0;j<90;j++) {
    const a = random()*Math.PI*2
    const r = random()*76
    const x = 128 + r*Math.cos(a)
    const y = 128 + r*Math.sin(a)
    const size = 18+random()*34
    const fade = ctx.createRadialGradient(x,y,0,x,y,size)
    fade.addColorStop(0,'rgba(255,255,255,.35)')
    fade.addColorStop(.6,'rgba(226,235,255,.12)')
    fade.addColorStop(1,'rgba(190,215,255,0)')
    ctx.fillStyle = fade
    ctx.fillRect(0,0,256,256)
  }
  return new THREE.CanvasTexture(canvas)
}

function rain(scene) {
  const rng = dice(1952)
  const geom = new THREE.BufferGeometry()
  const drops = []
  for (let i=0;i<860;i++) {
    const x = rng()*60-30
    const y = rng()*42-21
    const z = rng()*58-29
    drops.push(x,y,z,x+.06,y+.45,z-.66)
  }
  const xyz = new THREE.Float32BufferAttribute(drops,3)
  geom.setAttribute('position',xyz)
  const mat = new THREE.LineBasicMaterial({
    color:0xcde9ff,transparent:true,opacity:.33,depthWrite:false
  })
  const lines = new THREE.LineSegments(geom,mat)
  scene.add(lines)
  return (cam,s)=>{
    lines.visible = s.weather===2 && s.pos.y<s.ceiling
    if (!lines.visible) return
    lines.position.copy(cam.position)
    lines.quaternion.copy(cam.quaternion)
    for (let i=0;i<drops.length;i+=6) {
      const py = (drops[i+1]+12600-24*s.t)%42-21
      const pz = (drops[i+2]+58+s.airspeed*s.t)%58-29
      xyz.setXYZ(i/3,drops[i],py,pz)
      xyz.setXYZ(i/3+1,drops[i+3],py+.45,pz-.66)
    }
    xyz.needsUpdate = true
  }
}

export function frontLayer(scene) {
  const layer = group(scene)
  const rainUpdate = rain(scene)
  const rng = dice(3414)
  const texture = cloudTexture()
  const mist = new THREE.SpriteMaterial({map:texture,color:0xadebff,transparent:true,opacity:.13,depthWrite:false})
  for(let i=0;i<79;i++){
    const bank=new THREE.Sprite(mist)
    bank.position.set((i%2?1:-1)*(260+175*rng()),14,i*87-1200)
    bank.scale.set(390,92,1)
    scene.add(bank)
  }
  const vapor = new THREE.SpriteMaterial({
    map:texture,color:0xabbfd3,transparent:true,depthWrite:false
  })
  // The same sine bands drive the wind field and the high-liquid-water pockets.
  for (let z=-1100;z<5300;z+=65) {
    const core = Math.sin((z+220)*.006)
    if (core<.2) continue
    const ceiling = 226+25*Math.sin(z*.005)
    for (let j=-1;j<=1;j++) {
      const cloud = new THREE.Sprite(vapor)
      cloud.position.set(j*334+120*rng()-60,ceiling-60*rng(),z)
      cloud.scale.set(720,165+105*rng(),1)
      layer.add(cloud)
    }
  }
  return (cam,s)=>{
    rainUpdate(cam,s)
    layer.visible = s.weather!==0
    if (!layer.visible) return
    layer.position.x = 55*Math.sin(s.t*s.front.wind*.006)
    vapor.opacity = [0,.62,.52,.25][s.weather]
    const immersion = clamp(1-Math.abs(s.pos.y-s.ceiling+32)/84)
    if (s.inCloud) scene.fog.density *= 1+immersion*3.5
  }
}
