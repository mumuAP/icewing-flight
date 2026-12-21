import {dice} from '../math.js'
import {group,shape,box,batch} from './mesh-workshop.js'

export function sea(scene) {
  const reflection=new THREE.WebGLRenderTarget(480,270)
  const mirror=new THREE.PerspectiveCamera()
  const vp=new THREE.Matrix4()
  const mat = new THREE.ShaderMaterial({
    uniforms:{skyMap:{value:reflection.texture},reflected:{value:vp}},
    vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      uniform sampler2D skyMap;
      uniform mat4 reflected;
      void main(){
        vec2 v=p.xz;
        float r=length(p-cameraPosition);
        float wave=sin(v.y*1.32+sin(v.x*.26))+sin(v.y*.36+v.x*.12);
        float ice=sin(v.x*.028+cos(v.y*.031))+sin(v.y*.05+cos(v.x*.023));
        vec3 a=mix(vec3(.025,.15,.29),vec3(.12,.46,.58),ice*.21+.5);
        a+=vec3(.035,.06,.09)*wave*.26*(1.-smoothstep(40.,500.,r));
        a+=vec3(.08,.26,.23)*exp(-abs(v.x-160.+wave*12.)*.008);
        vec4 q=reflected*vec4(p,1.);
        vec2 uv=.5+.5*q.xy/q.w+vec2(.001,.003)*wave;
        vec3 glint=texture2D(skyMap,uv).rgb;
        a=mix(a,glint,.24+.32*smoothstep(50.,1100.,r));
        gl_FragColor=vec4(mix(a,vec3(.45,.63,.82),smoothstep(550.,3600.,r)),1.);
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
    const size = 2 + rng()**3*33
    const high = Math.abs(x)>360
    const height = high ? rng()*22+3 : .45
    const slab = shape(floes,plate,high?0x8dd7ff:0xb0dbfb,x,height*.45,z,size,height,size*.73)
    slab.rotation.y = rng()*6
    if (high) {
      slab.rotation.x = .31*rng()
      shape(floes,plate,0xbceaff,x,4,z,size*.66,height*1.45,size*.8).rotation.z = rng()-.5
    }
  }
  batch(floes)
  return (renderer,cam)=>{
    mirror.position.copy(cam.position)
    mirror.position.y=-cam.position.y-.7
    const look=cam.getWorldDirection(new THREE.Vector3())
    look.y*=-1
    mirror.lookAt(look.add(mirror.position))
    mirror.projectionMatrix.copy(cam.projectionMatrix)
    mirror.updateMatrixWorld()
    vp.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
    water.visible=false
    renderer.setRenderTarget(reflection)
    renderer.render(scene,mirror)
    renderer.setRenderTarget(null)
    water.visible=true
  }
}
