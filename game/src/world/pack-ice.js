import {dice} from '../math.js'
import {group,shape,box,batch} from './mesh-workshop.js'

export function sea(scene) {
  const mat = new THREE.ShaderMaterial({
    vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      void main(){
        vec2 v=p.xz;
        float r=length(p-cameraPosition);
        float wave=sin(v.y*1.32+sin(v.x*.26))+sin(v.y*.36+v.x*.12);
        float ice=sin(v.x*.028+cos(v.y*.031))+sin(v.y*.05+cos(v.x*.023));
        vec3 a=mix(vec3(.025,.15,.29),vec3(.12,.46,.58),ice*.21+.5);
        a+=vec3(.035,.06,.09)*wave*.26*(1.-smoothstep(40.,500.,r));
        a+=vec3(.08,.26,.23)*exp(-abs(v.x-160.+wave*12.)*.008);
        gl_FragColor=vec4(mix(a,vec3(.49,.66,.84),smoothstep(500.,3800.,r)),1.);
      }`
  })
  const water = new THREE.Mesh(new THREE.PlaneGeometry(16000,18000),mat)
  water.rotation.x = -Math.PI/2
  water.position.y = -.35
  scene.add(water)
  const rng = dice(712)
  const floes = group(scene)
  const plate = new THREE.CylinderGeometry(.86,1,1,7)
  for (let i=0;i<1420;i++) {
    const z = rng()*8000-2500
    const x = (rng()-.5)*1060
    const size = 3 + rng()**3*43
    const high = Math.abs(x)>360
    const height = high ? rng()*63+6 : .45
    const slab = shape(floes,plate,high?0x8dd7ff:0xb0dbfb,x,height*.45,z,size,height,size*.73)
    slab.rotation.y = rng()*6
    if (high) {
      slab.rotation.x = .31*rng()
      box(floes,0xa8f4ff,x,12,z,size*.66,height*1.4,size*.8).rotation.z = rng()-.5
    }
  }
  batch(floes)
}
