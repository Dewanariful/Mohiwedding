// Soft generative music (no audio file needed): warm pads + gentle pentatonic bells with a dreamy echo.
const PADS = [[146.83, 220, 277.18], [196, 246.94, 293.66], [164.81, 246.94, 329.63], [130.81, 196, 261.63]] // D, G, Em, C-ish
const BELLS = [587.33, 659.25, 739.99, 880, 987.77, 1174.66]
let ctx, master, timers = [], playing = false

function setup() {
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  master = ctx.createGain(); master.gain.value = 0
  const wet = ctx.createGain(); wet.gain.value = 0.5
  const d = ctx.createDelay(1); d.delayTime.value = 0.42
  const fb = ctx.createGain(); fb.gain.value = 0.45
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200
  d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet)
  master.connect(ctx.destination); master.connect(d); wet.connect(ctx.destination)
}
function tone(freq, t, { type = 'sine', attack, hold, release, vol }) {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.value = freq
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack)
  g.gain.setTargetAtTime(0, t + attack + hold, release)
  o.connect(g); g.connect(master); o.start(t); o.stop(t + attack + hold + release * 6)
}
let step = 0
const pad = () => { const t = ctx.currentTime + 0.05; PADS[step++ % PADS.length].forEach(f => tone(f, t, { type: 'triangle', attack: 2.5, hold: 3, release: 1.6, vol: 0.05 })) }
const bell = () => { const f = BELLS[Math.floor(Math.random() * BELLS.length)]; tone(f, ctx.currentTime + 0.05, { attack: 0.01, hold: 0.05, release: 0.9, vol: 0.05 }) }

export const music = {
  get playing() { return playing },
  async play(url) {
    if (playing) return true
    try {
      if (url) { this.el ||= Object.assign(new Audio(url), { loop: true, volume: 0.5 }); await this.el.play() }
      else {
        if (!ctx) setup()
        await ctx.resume()
        master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.9, ctx.currentTime, 1.2)
        pad(); timers = [setInterval(pad, 8000), setInterval(() => Math.random() > 0.25 && bell(), 1700)]
      }
      playing = true; return true
    } catch { return false }
  },
  pause() {
    if (!playing) return
    playing = false
    if (this.el) return this.el.pause()
    timers.forEach(clearInterval); master.gain.setTargetAtTime(0, ctx.currentTime, 0.4)
  },
}
