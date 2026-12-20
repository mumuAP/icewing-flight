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
  const mat = new THREE.PointsMaterial({color:0xeeffff,size:.094,transparent:true,opacity:.8})
  const flakes = new THREE.Points(geom,mat)
  scene.add(flakes)
  return (s,cam)=>{
    flakes.position.copy(cam.position)
    geom.setDrawRange(0,[190,3200,2050,770][s.weather])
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
