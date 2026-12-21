import {dice} from '../math.js'

export function squall(scene) {
  const geom = new THREE.BufferGeometry()
  const data = []
  const random = dice(700)
  for (let i=0;i<3200;i++) {
    data.push(random()*100-50,random()*74-37,random()*112-56)
  }
  const points = new THREE.BufferAttribute(new Float32Array(data),3)
  geom.setAttribute('position',points)
  const sprite=document.createElement('canvas')
  sprite.width=sprite.height=32
  const ctx=sprite.getContext('2d')
  const soft=ctx.createRadialGradient(16,16,0,16,16,16)
  soft.addColorStop(0,'white')
  soft.addColorStop(.35,'#ffffffaf')
  soft.addColorStop(1,'#ffffff00')
  ctx.fillStyle=soft
  ctx.fillRect(0,0,32,32)
  const mat = new THREE.PointsMaterial({map:new THREE.CanvasTexture(sprite),color:0xeeffff,size:.23,transparent:true,opacity:.78,depthWrite:false})
  const flakes = new THREE.Points(geom,mat)
  scene.add(flakes)
  return (s,cam)=>{
    flakes.position.copy(cam.position)
    geom.setDrawRange(0,[1120,3200,2050,770][s.weather])
    mat.size=s.weather===1?.36:.27
    for (let i=0;i<geom.drawRange.count;i++) {
      const j = i*3
      points.setXYZ(i,
        (data[j]+1000+s.t*s.front.wind)%100-50,
        (data[j+1]+7400-s.t*(s.weather===2?23:4))%74-37,
        (data[j+2]+112+s.t*42)%112-56)
    }
    points.needsUpdate = true
  }
}
