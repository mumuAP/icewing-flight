import {group,box,strut,oval} from '../world/mesh-workshop.js'

export function cabin(cam) {
  const root = group(cam)
  const black = 0x071527
  for (const side of [-1,1]) {
    strut(root,black,[.46*side,.45,-.63],[.77*side,-.4,-.77],.035)
    strut(root,0x4b637b,[.45*side,.45,-.63],[.76*side,-.4,-.77],.016)
    box(root,0x162a40,.61*side,-.27,-.56,.38,.11,.84).rotation.y = side*.3
  }
  box(root,black,0,.408,-.73,1.53,.082,.17)
  oval(root,0xf7591b,0,-.64,-2.18,.68,.36,1.11)
  oval(root,0x10263d,0,-.45,-.81,.96,.27,.37)
  box(root,0x101c2b,0,-.34,-.58,1.76,.32,.13)
  return root
}
