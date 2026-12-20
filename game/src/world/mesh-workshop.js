import {vec} from '../math.js'

const cube = new THREE.BoxGeometry()
const cylinder = new THREE.CylinderGeometry(1,1,1,16)
const sphere = new THREE.SphereGeometry(1,20,12)
const paints = new Map()

export function group(parent,x=0,y=0,z=0) {
  const node = new THREE.Group()
  node.position.set(x,y,z)
  parent.add(node)
  return node
}

export function shape(parent,geo,color,x,y,z,w=1,h=1,d=1,lit=true) {
  const key = color+':'+lit
  if (!paints.has(key)) {
    paints.set(key,lit?new THREE.MeshPhongMaterial({color,flatShading:true,shininess:16})
      :new THREE.MeshBasicMaterial({color}))
  }
  const mesh = new THREE.Mesh(geo,paints.get(key))
  mesh.position.set(x,y,z)
  mesh.scale.set(w,h,d)
  parent.add(mesh)
  return mesh
}
export const box = (p,...args)=>shape(p,cube,...args)
export const drum = (p,...args)=>shape(p,cylinder,...args)
export const oval = (p,...args)=>shape(p,sphere,...args)

export function strut(p,c,a,b,r) {
  const from = vec(...a)
  const to = vec(...b)
  const middle = from.clone().lerp(to,.5)
  const rod = drum(p,c,...middle.toArray(),r,from.distanceTo(to),r)
  rod.quaternion.setFromUnitVectors(vec(0,1,0),to.sub(from).normalize())
  return rod
}

// Collapse static scenery that shares a geometry and paint into one draw call.
export function batch(root) {
  root.updateWorldMatrix(true,true)
  const inverse = root.matrixWorld.clone().invert()
  const sets = new Map()
  root.traverse(node=>{
    if (!node.isMesh || node.isInstancedMesh) return
    const key = node.geometry.uuid+node.material.uuid
    if (!sets.has(key)) sets.set(key,[])
    sets.get(key).push(node)
  })
  for (const nodes of sets.values()) {
    if (nodes.length<2) continue
    const mesh = new THREE.InstancedMesh(nodes[0].geometry,nodes[0].material,nodes.length)
    nodes.forEach((n,i)=>{
      mesh.setMatrixAt(i,n.matrixWorld.clone().premultiply(inverse))
      n.removeFromParent()
    })
    root.add(mesh)
  }
}
