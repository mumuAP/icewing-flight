import {canvas,point} from './cockpit/instruments.js'

export function controls(command) {
  const held = new Set()
  let stick = null
  let dx=0, dy=0
  const keys = {
    Enter:'start',KeyH:'help',Escape:'escape',KeyP:'pause',KeyC:'view',
    KeyG:'guide',KeyT:'power',KeyF:'flap',KeyE:'heat',KeyM:'mute',
    Digit1:'d0',Digit2:'d1',Digit3:'d2',KeyR:'restart',KeyX:'rate',
    BracketLeft:'down',BracketRight:'up'
  }
  window.addEventListener('keydown',e=>{
    if (e.altKey || e.metaKey || e.ctrlKey) return
    held.add(e.code)
    if (e.code==='Space' || e.code.startsWith('Arrow')) e.preventDefault()
    if (!e.repeat && keys[e.code]) command(keys[e.code])
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  canvas.addEventListener('pointerdown',e=>{
    const id = point(e)
    if (id) command(id)
    else {
      stick = [e.clientX,e.clientY]
      canvas.setPointerCapture(e.pointerId)
    }
  })
  canvas.addEventListener('pointermove',e=>{
    point(e)
    if (!stick) return
    dx = (e.clientX-stick[0])/120
    dy = (e.clientY-stick[1])/120
  })
  function center() {
    stick = null
    dx = dy = 0
  }
  canvas.addEventListener('pointerup',center)
  canvas.addEventListener('pointercancel',center)
  window.addEventListener('blur',()=>{
    center()
    held.clear()
    command('blur')
  })
  const axis = (a,b)=>Number(held.has(a))-Number(held.has(b))
  const limit = x=>Math.max(-1,Math.min(1,x))
  return ()=>({
    roll:limit(dx+axis('KeyD','KeyA')+axis('ArrowRight','ArrowLeft')),
    pitch:limit(dy+axis('ArrowDown','ArrowUp')),
    yaw:axis('KeyQ','KeyZ'),
    power:axis('KeyW','KeyS'),
    brake:held.has('KeyB'),
    action:held.has('Space')
  })
}
