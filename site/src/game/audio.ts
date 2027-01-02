/** 소리 파일 없이 브라우저에서 바로 만드는 효과음 */
export class Sound {
  private ctx: AudioContext | null = null
  private out!: GainNode
  private noise!: AudioBuffer
  private wind: GainNode | null = null
  muted = false

  start() {
    if (this.ctx) return void this.ctx.resume()
    try {
      this.ctx = new AudioContext()
    } catch {
      return
    }
    const { ctx } = this
    this.out = ctx.createGain()
    this.out.gain.value = this.muted ? 0 : 0.5
    const limit = ctx.createDynamicsCompressor()
    this.out.connect(limit).connect(ctx.destination)
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = this.noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const source = ctx.createBufferSource()
    source.buffer = this.noise
    source.loop = true
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 420
    filter.Q.value = 0.6
    const sway = ctx.createOscillator()
    const depth = ctx.createGain()
    sway.frequency.value = 0.11
    depth.gain.value = 190
    sway.connect(depth).connect(filter.frequency)
    sway.start()
    this.wind = ctx.createGain()
    this.wind.gain.value = 0.075
    source.connect(filter).connect(this.wind).connect(this.out)
    source.start()
  }

  setMuted(muted: boolean) {
    this.muted = muted
    if (this.ctx) this.out.gain.setTargetAtTime(muted ? 0 : 0.5, this.ctx.currentTime, 0.05)
  }

  pause() {
    void this.ctx?.suspend()
  }

  stop() {
    void this.ctx?.close()
    this.ctx = null
  }

  private hiss(duration: number, volume: number, from: number, to: number, type: BiquadFilterType = 'lowpass', delay = 0) {
    const { ctx } = this
    if (!ctx || volume < 0.002) return
    const t = ctx.currentTime + delay
    const source = ctx.createBufferSource()
    source.buffer = this.noise
    const filter = ctx.createBiquadFilter()
    filter.type = type
    filter.frequency.setValueAtTime(from, t)
    filter.frequency.exponentialRampToValueAtTime(to, t + duration)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(volume, t)
    gain.gain.exponentialRampToValueAtTime(0.0008, t + duration)
    source.connect(filter).connect(gain).connect(this.out)
    source.start(t, Math.random(), duration + 0.05)
  }

  private tone(duration: number, volume: number, from: number, to: number, type: OscillatorType = 'sine', delay = 0) {
    const { ctx } = this
    if (!ctx || volume < 0.002) return
    const t = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(from, t)
    osc.frequency.exponentialRampToValueAtTime(to, t + duration)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.linearRampToValueAtTime(volume, t + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0008, t + duration)
    osc.connect(gain).connect(this.out)
    osc.start(t)
    osc.stop(t + duration + 0.05)
  }

  shot() {
    this.hiss(0.09, 0.5, 7000, 900)
    this.hiss(0.34, 0.2, 1700, 180)
    this.tone(0.12, 0.5, 190, 48)
    this.tone(0.06, 0.12, 2400, 500, 'sawtooth')
  }
  empty = () => this.tone(0.04, 0.16, 1500, 900, 'square')
  reload() {
    this.hiss(0.05, 0.25, 3800, 1400, 'bandpass', 0.15)
    this.tone(0.05, 0.14, 420, 200, 'square', 0.17)
    this.hiss(0.06, 0.32, 3000, 1100, 'bandpass', 1.0)
    this.tone(0.06, 0.2, 320, 150, 'square', 1.02)
    this.tone(0.22, 0.1, 500, 1500, 'sine', 1.25)
  }
  hit(critical: boolean) {
    this.tone(0.05, 0.16, critical ? 2100 : 1400, critical ? 1900 : 1100, 'triangle')
    if (critical) this.tone(0.07, 0.14, 2800, 2600, 'triangle', 0.045)
  }
  throw = (near: number) => this.hiss(0.18, 0.3 * near, 500, 1800, 'bandpass')
  splat = (near: number) => this.hiss(0.16, 0.32 * near, 1500, 350)
  hurt() {
    this.hiss(0.2, 0.5, 1100, 240)
    this.tone(0.16, 0.35, 150, 62)
  }
  explode(near: number) {
    this.hiss(1.5, 0.95 * near, 2400, 60)
    this.tone(0.85, 0.8 * near, 95, 26)
  }
  alert = (near: number) => {
    this.tone(0.09, 0.12 * near, 740, 740, 'square')
    this.tone(0.12, 0.12 * near, 990, 990, 'square', 0.11)
  }
  horn = () => [185, 233].forEach((f) => this.tone(0.9, 0.3, f, f * 0.98, 'sawtooth'))
  step = (path: boolean) => this.hiss(path ? 0.06 : 0.13, path ? 0.07 : 0.12, path ? 900 : 2600, path ? 300 : 900, path ? 'lowpass' : 'bandpass')
  smash(near: number, soft: boolean) {
    this.hiss(soft ? 0.5 : 0.4, 0.6 * near, soft ? 2200 : 4200, soft ? 260 : 700)
    this.tone(0.16, 0.4 * near, soft ? 130 : 220, 50, soft ? 'sine' : 'square')
  }
  honk = (near: number) => [392, 494].forEach((f) => this.tone(0.34, 0.16 * near, f, f, 'square'))
  deny = () => this.tone(0.12, 0.14, 330, 220, 'triangle')
  pickup = () => [660, 880].forEach((f, i) => this.tone(0.14, 0.16, f, f, 'triangle', i * 0.08))
  thermal = (on: boolean) => this.tone(0.2, 0.12, on ? 300 : 1100, on ? 1300 : 260)
  power() {
    this.tone(1.3, 0.3, 50, 130, 'sawtooth')
    ;[392, 523, 659].forEach((f, i) => this.tone(0.5, 0.12, f, f, 'triangle', 0.8 + i * 0.12))
  }
  bell = () => [523, 659, 784, 1047].forEach((f, i) => this.tone(1.5, 0.15, f, f, 'sine', i * 0.19))
}
