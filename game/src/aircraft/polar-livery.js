import {group,drum,strut,oval,box} from '../world/mesh-workshop.js'
export const ink=0x112137, milk=0xfff5dc

// Longitudinal stations describe elliptical sections of the airframe.
export function loft(p,stations,paint) {
  const points=[], triangles=[]
  for (const [j,[z,y,w,h]] of stations.entries()) {
    for (let i=0;i<32;i++) {
      const a=i*Math.PI/16
      points.push(w*Math.cos(a),y+h*Math.sin(a),z)
      const k=j*32+i, n=j*32+(i+1)%32
      if(j) triangles.push(k-32,n-32,n,n,k,k-32)
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  const mesh=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:paint,shininess:49}))
  p.add(mesh)
  return mesh
}

function paintWing(color) {
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=320
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#'+new THREE.Color(color).getHexString()
  ctx.fillRect(0,0,1024,320)
  for(const [x,w,c] of [[660,79,'#fffbdf'],[739,54,'#13233c'],[793,27,'#fffbdf'],[965,59,'#14223c']]) {
    ctx.fillStyle=c
    ctx.fillRect(x,0,w,320)
  }
  ctx.fillStyle='#0f233844'
  for(let i=48;i<1024;i+=57) ctx.fillRect(i,0,1,320)
  ctx.fillRect(115,243,815,3)
  ctx.fillRect(15,43,990,2)
  for(const r of [82,70]) {
    ctx.fillStyle=r===82?'#fff7eb':'#152845'
    ctx.beginPath()
    ctx.arc(395,145,r,0,Math.PI*2)
    ctx.fill()
  }
  ctx.fillStyle='#fff7eb'
  ctx.fillRect(345,132,100,26)
  ctx.fillRect(382,95,26,100)
  const map=new THREE.CanvasTexture(canvas)
  map.colorSpace=THREE.SRGBColorSpace
  map.anisotropy=4
  return map
}

export function wing(p,side,width,y,z,chord,color) {
  const points=[],uv=[],faces=[]
  const spans=[0,.2,.5,.77,.9,.96,.985,.996,1]
  spans.forEach((u,i)=>{
    const taper=1-.1*u-.85*Math.pow(u,60)
    for(let j=0;j<=40;j++) {
      const a=j*Math.PI/20
      const v=.5-.5*Math.cos(a)
      const profile=(.071*Math.sin(a)*(1.25-.68*v)+.026*Math.sin(v*Math.PI))*chord
      points.push(side*u*width,y+profile*taper,z+chord*((v-.5)*taper+.5))
      uv.push(u,1-v)
      const k=i*41+j
      if(i&&j) faces.push(k-42,k-1,k,k,k-41,k-42)
    }
  })
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const mesh=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({
    side:THREE.DoubleSide,map:paintWing(color),shininess:35
  }))
  p.add(mesh)
}

export function gear(p,side,skis) {
  const leg=group(p,side*1.13,-1.34,-.71)
  for(const z of [-1.32,.27]) {
    strut(p,ink,[side*.39,-.35,z],[side*1.13,-1.34,-.71],.064)
  }
  strut(p,0xd6deeb,[side*.37,-.57,-.55],[side*1.06,-1.28,-.7],.046)
  strut(p,0xff6f17,[side*.37,-.57,-.55],[side*.78,-.98,-.63],.081)
  oval(leg,0x08121c,0,0,0,.19,.36,.36)
  for(const [r,c] of [[.21,0xb0bfd0],[.135,ink],[.067,0xff6222]]) {
    drum(leg,c,0,0,0,r,.42-r*.28,r).rotation.z=Math.PI/2
  }
  if(skis) {
    oval(leg,ink,0,-.29,.02,.28,.075,1.32)
    oval(leg,0x96b1c9,0,-.21,-1.22,.22,.052,.42).rotation.x=.38
    strut(leg,ink,[0,0,0],[0,-.26,-.86],.027)
  }
}
