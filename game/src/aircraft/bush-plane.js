import {group,oval,drum,box,strut} from '../world/mesh-workshop.js'
import {ink,milk,loft,wing,gear} from './polar-livery.js'
import {rime,vortices} from './ice-accretion.js'

export function propeller(parent,z,r) {
  const rotor=group(parent,0,-.08,z)
  const blades=group(rotor)
  for(let i=0;i<3;i++){
    const b=group(blades)
    b.rotation.z=i*2.0944
    oval(b,ink,0,r*.53,0,.112,r*.47,.044)
    oval(b,0xffbb34,0,r*.94,0,.067,r*.07,.04)
  }
  const blur=group(rotor)
  for(const [a,b,opacity] of [[.12,1,.063],[.76,.81,.055],[.94,.99,.13],[.3,.57,.06]]) {
    const ring=new THREE.Mesh(new THREE.RingGeometry(r*a,r*b,96),
      new THREE.MeshBasicMaterial({color:a>.9?0xffcb72:0xa4bed7,transparent:true,opacity,side:2,depthWrite:false}))
    blur.add(ring)
  }
  oval(rotor,milk,0,0,-.14,.24,.24,.36)
  return s=>{
    blades.rotation.z=s.t*51
    blur.visible=s.airspeed>1 && s.fuel>0
    blades.visible=!blur.visible
  }
}

export function aircraft(scene,s) {
  const p=group(scene)
  const {color,span}=s.frame
  const half=span/2
  loft(p,[[-2.7,0,.55,.56],[-1.7,0,.73,.69],[-.42,0,.83,.74],
    [.61,0,.78,.68],[1.32,0,.6,.54],[3.55,.11,.16,.2],[4,.14,.01,.02]],color)
  loft(p,[[-2.95,-.08,.47,.46],[-2.83,-.08,.72,.69],[-2.48,-.08,.78,.75],
    [-2.02,-.06,.76,.72],[-1.75,-.06,.68,.69]],color)
  drum(p,ink,0,-.08,-2.92,.61,.08,.61).rotation.x=1.571
  const spin=propeller(p,-3.05,1.49)
  const glass=loft(p,[[-1.8,.29,.52,.16],[-1.17,.48,.72,.47],[-.45,.5,.81,.54],
    [.49,.46,.76,.49],[1.36,.26,.43,.21]],0x296283)
  Object.assign(glass.material,{transparent:true,opacity:.84,shininess:95,specular:new THREE.Color(0xddffff)})
  oval(p,ink,0,.48,-.2,.68,.42,1.27)
  const fin=new THREE.Shape()
  fin.moveTo(-2.44,.14)
  fin.bezierCurveTo(-3.17,1.25,-3.35,1.86,-3.97,1.64)
  fin.lineTo(-4.04,.2)
  fin.closePath()
  const rudder=new THREE.Mesh(new THREE.ExtrudeGeometry(fin,{depth:.105,bevelSize:.04,bevelThickness:.04,bevelSegments:4}),
    new THREE.MeshPhongMaterial({color}))
  rudder.rotation.y=Math.PI/2
  rudder.position.x=-.05
  p.add(rudder)
  for(const [h,w,tone] of [[1.21,.76,milk],[1.38,.63,ink]]) box(p,tone,0,h,4-w/2,.2,.14,w)
  const beacon=oval(p,0xff3045,0,1.7,3.8,.085,.074,.086,false)
  strut(p,ink,[0,.08,3.1],[0,-1.51,3.46],.064)
  strut(p,0xb8cfde,[0,-.24,2.5],[0,-1.24,3.38],.043)
  oval(p,ink,0,-1.5,3.46,.1,.2,.2)
  const frost=[],flaps=[]
  for(const side of [-1,1]){
    wing(p,side,half,.98,-1.38,1.92,color)
    wing(p,side,2.25,.2,2.84,1.08,color)
    const flap=group(p,side*half*.34,.98,.48)
    box(flap,ink,0,0,.075,half*.43,.06,.15)
    flaps.push(flap)
    gear(p,side,s.kit(2))
    for(const [x,z] of [[.74,-1.1],[.81,-.37],[.76,.45]]) {
      strut(p,ink,[x*side,.29,z],[x*side,.94,z+.15],.042)
    }
    for(const z of [-1.04,.27]) strut(p,ink,[side*.51,-.47,-.58],[side*half*.67,.96,z],.048)
    for(const [y,r,c] of [[-.12,.105,milk],[-.24,.047,ink]]) {
      strut(p,c,[side*.749,y,.45],[side*.13,.12,3.58],r)
    }
    if(s.kit(3)) oval(p,ink,side*2.86,.67,-.4,.19,.22,1.17)
    if(s.kit(4)) oval(p,0xffefbe,side*1.24,.88,-1.34,.14,.12,.12,false)
    oval(p,side>0?0x19ffac:0xff1b39,side*half,.99,-.44,.055,.056,.13,false)
    frost.push(rime(p,side,half,.99,-1.36,side*47))
    frost.push(rime(p,side,2.2,.2,2.85,side*99))
  }
  if(s.kit(10)) oval(p,ink,0,-.64,.11,.48,.31,1.4)
  const trail=vortices(p,half)
  return state=>{
    p.position.copy(state.pos)
    p.quaternion.copy(state.attitude)
    spin(state)
    beacon.scale.setScalar(state.t%1.2<.15?.115:.047)
    flaps.forEach(f=>f.rotation.x=state.flaps*.25)
    const {left,right,tail}=state.iceMm
    frost.forEach((f,i)=>f([left,tail,right,tail][i]))
    trail(state)
    return p
  }
}
