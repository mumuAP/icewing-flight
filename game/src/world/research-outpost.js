import {box,drum,group,batch,strut,oval} from './mesh-workshop.js'
import {snow} from './runway-lights.js'
const steel=0x24384b, wood=0x8a4428, red=0xc82f1b

function depot(base) {
  const shed=group(base,-79,.6,-58)
  shed.rotation.y=2.47
  shed.scale.setScalar(.88)
  box(shed,steel,0,5,-11,30,10,.4)
  for(let i=-4;i<=4;i++) {
    box(shed,0xffbc68,i*2.8,5,-10.76,2.51,2.4,.2,false)
    box(shed,steel,i*2.8,5,-10.62,.08,2.4,.24)
  }
  for(let i=-2;i<=2;i++) {
    box(shed,wood,i*6,11.2,0,.19,.24,22)
    box(shed,steel,i*6,6,-10,.3,12,.3)
  }
  box(shed,0xa25f36,0,.06,-1,30,.1,20)
  for(const side of [-1,1]){
    box(shed,wood,side*14.7,5,0,.5,10,22)
    box(shed,wood,side*11.8,5,11,6.4,10,.5)
    box(shed,0xd5eaff,side*7.5,12,0,16.2,.55,24).rotation.z=-side*.25
    for(let i=0;i<8;i++) {
      const z=11-i*3.1
      box(shed,steel,side*14.94,5,z,.24,10,.28)
      strut(shed,steel,[0,13.84,z],[side*15,10,z],.21)
      box(shed,steel,side*(9+i*.8),5,11.33,.12,10,.18)
    }
    box(shed,0xffdb86,side*11.6,6,11.46,5,.99,.1,false)
    strut(shed,steel,[side*7,10,11],[side*14,4,11],.14)
    for(let k=0;k<5;k++) box(shed,wood,side*(6+k%2),.62+k*.43,-4+k,1.4,1.3,1.3)
  }
  for(let i=-2;i<=2;i++){
    box(shed,0xffdc94,i*4,9.45,10,2.9,.23,.38,false)
    strut(shed,steel,[i*4,9.8,11],[i*4,13.5-Math.abs(i*4)*.23,11],.11)
  }
  box(shed,steel,0,10,11,30,.39,.6)
  const glow=new THREE.PointLight(0xff9829,150,24)
  glow.position.set(0,6,5)
  shed.add(glow)
  const truck=group(base,-79,.69,-79)
  truck.rotation.y=1
  box(truck,steel,0,.64,0,3,.7,9)
  box(truck,0xfe6317,0,1.82,3,3,2.45,2.8)
  box(truck,steel,0,2.39,3,3.05,.89,2.84)
  drum(truck,0xbacbd9,0,2,-1.43,1.38,5.5,1.38).rotation.x=Math.PI/2
  for(const x of [-1.35,1.35]) for(const z of [-3,-1,3]) {
    drum(truck,0x0b1720,x,.59,z,.6,.46,.6).rotation.z=Math.PI/2
  }
}

export function station(parent) {
  const base=group(parent)
  depot(base)
  const apron=box(base,0x6590ae,-74,-.47,-78,75,2.16,91)
  apron.material=snow
  for(let i=0;i<28;i++) {
    const z=i*3.2-123
    oval(base,0xc1e1f7,-106,0,z,8,2+Math.sin(i*.9),5)
    box(base,0x90b0ca,-65,.619,z,43,.012,.035)
  }
  const tower=group(base,-56,0,-122)
  tower.scale.setScalar(.52)
  box(tower,steel,0,3,0,16,6,15)
  for(let j=-6;j<7;j+=3) box(tower,0xffdd87,j,4,-7.6,2,1.6,.2,false)
  for(let i=0;i<6;i++) drum(tower,i%2?red:0xfdfaff,0,2+i*4,0,4.1,4,4.1)
  for(const y of [24,29]) drum(tower,steel,0,y,0,6.1,.73,6.1)
  drum(tower,0xffdb87,0,26.4,0,5.1,4.4,5.1,false)
  for(let i=0;i<16;i++) box(tower,steel,5.15*Math.cos(i*.393),26,5.15*Math.sin(i*.393),.39,5,.39)
  drum(tower,red,0,29.7,0,4.8,1,4.8)
  drum(tower,steel,0,33,0,.14,8,.14)
  oval(tower,0xff273a,0,37,0,.4,.4,.4,false)
  const coast=group(base,94,0,-94)
  box(coast,0xa4cbe3,0,-1,0,105,3,136)
  for(let i=0;i<5;i++) {
    const x=i%2*27-8,z=i*22-51
    box(coast,i%2?wood:steel,x,4,z,24,8,15)
    box(coast,0xdef3ff,x,8,z,25,1,16)
    for(let j=-9;j<=9;j+=4) box(coast,0xffcd64,x+j,5,z+7.6,2.6,2,.1,false)
  }
  for(let i=0;i<7;i++) drum(coast,i%2?red:0xf2f6ff,-33,3+i*6,42,4.7,6,4.7)
  drum(coast,steel,-33,42,42,6,.8,6)
  drum(coast,0xffeba8,-33,45,42,4,5,4,false)
  drum(coast,red,-33,48,42,5.2,1,5.2)
  drum(base,steel,-70,3.51,-81,.095,7.02,.095)
  batch(base)
  const sock=group(base,-70,7.02,-81)
  const bands=[]
  for(let i=0;i<7;i++){
    const r=.59-i*.055
    const band=drum(sock,i%2?0xfff5d8:0xff530b,i*.63,0,0,r,.68,r)
    band.rotation.z=1.57
    bands.push(band)
  }
  const shaft=group(coast,-33,45,42)
  const beam=new THREE.Mesh(new THREE.ConeGeometry(14,235,32,1,true),
    new THREE.MeshBasicMaterial({color:0xffeebe,transparent:true,opacity:.097,depthWrite:false,side:2}))
  beam.position.z=117
  beam.rotation.x=-Math.PI/2
  shaft.add(beam)
  return s=>{
    shaft.rotation.y=Math.sin(s.t*.36)*1.44
    sock.rotation.y=(s.front.wind<0?Math.PI:0)+.27*Math.sin(s.t)-.59
    bands.forEach((b,i)=>b.position.y=i*(.052*Math.sin(s.t*6-i*.6)-.12))
  }
}
