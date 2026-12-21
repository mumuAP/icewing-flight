import {clamp} from '../math.js'
const {sin,cos,abs}=Math
export function ground(x,z) {
  const coast=475+52*sin(z*.008)+32*cos(z*.017)
  const d=Math.max(0,abs(x)-coast)
  if(!d) return 0
  const cut=z+64*sin(x*.007)+30*cos(z*.016)
  const ridge=1-abs(sin(cut*.004+x*.002))
  const shelf=1-abs(cos(cut*.013-x*.008))
  const ribs=sin(cut*.048+x*.034)*13+cos(z*.11-x*.077)*6
  return Math.max(0,Math.sqrt(d)*(5+13*ridge+4*shelf)+.13*d+ribs)
}

export function mountains(scene) {
  for(const side of [-1,1]){
    const pos=[],colors=[],index=[]
    const step=15, cols=72
    for(let z=-3550;z<7100;z+=step) {
      for(let j=0;j<cols;j++) {
        const x=side*(365+13*j+j*j*.27)
        const h=ground(x,z)
        const slopeX=(ground(x+8,z)-ground(x-8,z))/16
        const slopeZ=(ground(x,z+8)-ground(x,z-8))/16
        const slope=Math.hypot(slopeX,slopeZ)
        const light=clamp(.66-.24*side-.22*slopeZ,.26,1.1)
        const snow=clamp((h-160)/230+.9-slope*.65)
        const ice=clamp(1-h/138)*(.72+.28*cos(z*.087+x*.13))
        const col=new THREE.Color(0x243857).lerp(new THREE.Color(0xe1f0ff),snow)
        col.lerp(new THREE.Color(0x68d8fa),ice).multiplyScalar(light)
        if(ice>.4 && slope>2) col.lerp(new THREE.Color(0xd5ffff),.6)
        const k=pos.length/3
        if(j && k>=cols) index.push(k-cols-1,k-cols,k,k,k-1,k-cols-1)
        pos.push(x,h||-2,z)
        colors.push(...col.toArray())
      }
    }
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
    geometry.setIndex(index)
    const rock=new THREE.MeshBasicMaterial({side:2,vertexColors:true})
    rock.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 terrain;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n terrain=position;')
      shader.fragmentShader=`
        varying vec3 terrain;
        float grain(vec2 p) {
          vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
          q+=dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float strata(vec2 p) {
          vec2 i=floor(p),f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(grain(i),grain(i+vec2(1,0)),f.x),
                     mix(grain(i+vec2(0,1)),grain(i+1.),f.x),f.y);
        }
      `+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 p=vec2(terrain.z+.42*terrain.x,terrain.y+.18*terrain.z);
        float n=strata(p*.042)*.46+strata(p*.17)*.34+strata(p*.51)*.2;
        float crag=smoothstep(.36,.62,n+diffuseColor.r*.49);
        diffuseColor.rgb*=.52+.78*n;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.73,.95),crag*.38);
        float seam=abs(strata(p*vec2(.084,.025)+n*.23)-.45);
        diffuseColor.rgb*=.81+.19*smoothstep(.0,.053,seam);
      `)
    }
    scene.add(new THREE.Mesh(geometry,rock))
  }
}
