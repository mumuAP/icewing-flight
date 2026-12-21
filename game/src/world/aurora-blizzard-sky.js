export function sky(scene) {
  const uniforms = {time:{value:0},storm:{value:0}}
  const material = new THREE.ShaderMaterial({
    uniforms,side:THREE.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 ray;
      uniform float time,storm;
      float hash(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);
        float h=max(0.,d.y);
        float u=atan(d.x,-d.z);
        float t=time*.034;
        vec3 c=mix(vec3(.49,.66,.84),vec3(.018,.042,.16),smoothstep(-.06,.24,h));
        c+=vec3(.34,.12,.23)*exp(-abs(h-.075)*23.);
        vec2 cell=vec2(u,h)*355.;
        c+=step(.995,hash(floor(cell)))*smoothstep(.48,.04,length(fract(cell)-.5))*.8;
        for(int i=0;i<3;i++){
          float k=float(i);
          float x=u+.65*k+.08*sin(t+k);
          float base=.137+.068*k+.072*sin(x*5.+t)+.036*sin(13.*x+t)
                     +.014*sin(36.*x)+.027*noise(vec2(x*12.,t));
          float v=h-base;
          float f=x-.48*v+.06*sin(x*7.+v);
          float folds=.37+.45*noise(vec2(f*90.,t))+.3*noise(vec2(f*360.,t));
          float ribbon=smoothstep(-.012,.019,v)*exp(-max(0.,v)*15.);
          vec3 hue=mix(vec3(.015,.94,.52),vec3(.03,.55,.95),smoothstep(.0,.11,v));
          hue=mix(hue,vec3(.57,.14,.91),smoothstep(.024,.15,v+.053*k));
          c+=hue*folds*(ribbon+.15*exp(-abs(v)*9.))*.79;
        }
        float moon=length(d-normalize(vec3(.36,.24,-1)));
        c+=vec3(.78,.95,1.)*(smoothstep(.023,.021,moon)+.35*exp(-moon*22.));
        vec2 cloud=d.xz/(.08+h)*1.6+t;
        float fog=noise(cloud)*.64+noise(cloud*4.)*.24+noise(cloud*18.)*.12;
        c=mix(c,vec3(.35,.48,.62)+fog*.24,storm*(.55+.45*fog));
        gl_FragColor=vec4(c/(1.+.17*c),1.);
      }`
  })
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7900,48,32),material)
  dome.renderOrder = -10
  scene.add(dome)
  return (cam,s)=>{
    dome.position.copy(cam.position)
    uniforms.time.value = s.t
    uniforms.storm.value = [0,1,.84,.4][s.weather]
  }
}
