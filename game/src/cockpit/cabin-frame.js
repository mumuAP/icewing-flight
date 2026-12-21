import {group,box,strut,oval,drum} from '../world/mesh-workshop.js'
import {propeller} from '../aircraft/bush-plane.js'
import {drawSurface} from './instruments.js'
import {gauges} from './deice-panel.js'

export function cabin(cam) {
  const root=group(cam)
  const leather=0x111c2a, rim=0x374354
  for(const side of [-1,1]) {
    const foot=[side*.813,-.252,-1]
    const head=[side*.58,.53,-1]
    strut(root,leather,foot,head,.042)
    strut(root,rim,[side*.775,-.248,-.99],[side*.54,.53,-.99],.012)
    for(let i=0;i<7;i++) oval(root,0x748292,side*(.81-.033*i),-.28+i*.116,-.959,.008,.008,.008)
    box(root,leather,side*1.14,-.36,-1,.22,.26,.36).rotation.y=side*.28
  }
  box(root,leather,0,.594,-1.02,2.4,.082,.13)
  const hood=oval(root,0xff590f,0,-.755,-2.53,.78,.399,1.38)
  oval(root,0x253041,0,-.73,-2.58,.24,.405,1.4)
  const spin=propeller(group(root,0,-.69,-3.86),0,1.47)
  // A rolled leather coaming, with individual stitches on the forward lip.
  const lip=[]
  for(let i=-45;i<=45;i++) {
    const x=i*.022,y=-.211-.084*x*x,z=-1+.052*x*x
    lip.push(new THREE.Vector3(x,y,z))
    box(root,0x867363,x,y+.009,z+.021,.013,.002,.003)
  }
  root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lip),95,.022,14),
    new THREE.MeshPhongMaterial({color:leather,shininess:8})))
  box(root,leather,0,-.486,-1.096,2.3,.49,.125)
  box(root,0x06101e,0,.536,-.99,.274,.13,.049)
  const face=document.createElement('canvas')
  face.width=1280
  face.height=224
  const tex=new THREE.CanvasTexture(face)
  tex.colorSpace=THREE.SRGBColorSpace
  const board=new THREE.Mesh(new THREE.PlaneGeometry(1.89,.331),
    new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
  board.position.set(0,-.388,-1)
  root.add(board)
  for(const [x,r] of [[346,60],[482,61],[640,77],[798,61],[935,60]]) {
    const px=(x-640)/677
    drum(root,rim,px,-.409,-1.017,(r+9)/677,.029,(r+9)/677).rotation.x=1.571
    const ring=new THREE.Mesh(new THREE.TorusGeometry((r+6)/677,.005,12,64),
      new THREE.MeshPhongMaterial({color:0x768798,shininess:70}))
    ring.position.set(px,-.409,-1)
    root.add(ring)
  }
  root.refresh=s=>{
    spin(s)
    hood.material.color.setHex(s.frame.color)
    drawSurface(face,()=>gauges(s))
    tex.needsUpdate=true
  }
  return root
}
