let ctx,low,blade,out,tone
export function prime() {
  if (ctx) return
  ctx = new AudioContext()
  out = ctx.createGain()
  out.gain.value = 0
  out.connect(ctx.destination)
  function oscillator(type,gain,destination) {
    const wave = ctx.createOscillator()
    const volume = ctx.createGain()
    wave.type = type
    volume.gain.value = gain
    wave.connect(volume).connect(destination)
    wave.start()
    return wave
  }
  low = oscillator('triangle',.16,out)
  blade = oscillator('sine',.055,out)
  tone = ctx.createGain()
  tone.gain.value = 0
  tone.connect(ctx.destination)
  oscillator('square',.038,tone).frequency.value = 816
}
export function sound(s,active) {
  if (!ctx) return
  const now = ctx.currentTime
  const rpm = 33+42*s.throttle
  low.frequency.setTargetAtTime(rpm,now,.12)
  blade.frequency.setTargetAtTime(3*rpm,now,.12)
  out.gain.setTargetAtTime(active && s.fuel ? .62 : 0,now,.04)
  const warning = active && s.airspeed<s.stall+1 && !s.contact
  tone.gain.setTargetAtTime(warning && s.t%.5<.24 ? 1:0,now,.018)
}
