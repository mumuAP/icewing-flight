import {dice} from '../math.js'

export function ground(x,z) {
  const shore = 475 + 52*Math.sin(z*.008) + 32*Math.cos(z*.017)
  const d = Math.max(0,Math.abs(x)-shore)
  const ridge = .58 + .21*Math.sin(z*.006+x*.004) + .15*Math.sin(z*.021-x*.007)
  return d ? Math.min(920,Math.sqrt(d)*26*ridge + d*.16) : 0
}

export function mountains(scene) {
  const rng = dice(743)
  const points = [], colors = []
  function triangle(a,b,c) {
    const normal = b.clone().sub(a).cross(c.clone().sub(a)).normalize()
    const steep = Math.abs(normal.y)
    const snow = steep>.64-rng()*.13 || a.y>610
    const light = .67 + .25*normal.x + rng()*.18
    const tint = new THREE.Color(snow?0xb7dbff:0x294a72).multiplyScalar(light)
    for (const v of [a,b,c]) {
      points.push(...v.toArray())
      colors.push(...tint.toArray())
    }
  }
  for (const side of [-1,1]) {
    let last
    for (let z=-4500;z<7600;z+=88) {
      const row = []
      for (let i=0;i<26;i++) {
        const x = side*(320+i*42+i*i*2.6+35*rng())
        const depth = z+rng()*65
        const h = ground(x,depth)
        row.push(new THREE.Vector3(x,h?h*(.87+.25*rng()):-4,depth))
        if (i && last) {
          triangle(row[i-1],row[i],last[i])
          triangle(last[i],last[i-1],row[i-1])
        }
      }
      last = row
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  scene.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})))
}
