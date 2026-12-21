import {vec} from '../math.js'

export function position(cam,s,mode,orbit) {
  const p = s.pos
  const local = (x,y,z)=>vec(x,y,z).applyAxisAngle(vec(0,1,0),-s.heading).add(p)
  cam.up.set(0,1,0)
  cam.fov = 52
  if (mode==='hangar' || mode==='report') {
    const a = (mode==='hangar'?2.26:2.54)+orbit
    const radius = mode==='hangar'?s.frame.span*1.34:15.8
    cam.position.copy(p).add(vec(radius*Math.sin(a),mode==='hangar'?2.94:2.4,radius*Math.cos(a)))
    cam.lookAt(p)
    cam.translateX(mode==='report'?-4.8:-1.06)
    cam.translateY(.36)
    cam.fov = 42
  } else if (mode==='cockpit') {
    cam.position.copy(p).add(vec(0,.53,-.58).applyQuaternion(s.attitude))
    cam.quaternion.copy(s.attitude)
    if(s.guide && s.lock) cam.rotateY(Math.max(-.13,Math.min(.13,s.heading*.86)))
    cam.rotateX(-.032)
    cam.fov = 56
  } else {
    const ease=s.parcel?Math.min(1,(s.t-s.releaseTime)*1.1)*Math.max(0,Math.min(1,3-s.t+s.releaseTime)):0
    const length = Math.max(15,s.frame.span*1.22)+ease*3
    cam.position.copy(local(4.1+ease*2.8,2.35-ease*1.03,length+ease*1.4))
    cam.lookAt(local(.7-ease*2.05,1.18-ease*1.48,0))
    cam.rotateZ(s.roll*.18)
    cam.fov = 46
  }
  cam.updateProjectionMatrix()
}
