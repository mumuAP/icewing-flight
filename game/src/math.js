export const rad = Math.PI / 180
export const deg = 1 / rad
export const clamp = (n, low=0, high=1) => Math.max(low, Math.min(high,n))
export const approach = (a,b,t) => a + (b-a)*clamp(t)
export const angle = a => Math.atan2(Math.sin(a),Math.cos(a))
export const vec = (x,y,z) => new THREE.Vector3(x,y,z)
export const two = n => String(n).padStart(2,'0')
export function dice(seed) {
  return () => {
    seed = Math.imul(1664525,seed) + 1013904223 >>> 0
    return seed / 4294967296
  }
}
