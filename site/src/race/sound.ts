/** 소리 파일 없이 만드는 엔진, 바람, 타이어 소리와 알림음 */
export class Sound {
  private ctx: AudioContext | null = null
  private out!: GainNode
  private engine: OscillatorNode[] = []
  private engineGain!: GainNode
  private engineTone!: BiquadFilterNode
  private wind!: GainNode
  private tire!: GainNode
  private jet!: GainNode
  private noise!: AudioBuffer
  private muted = false
  private gear = 0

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
    this.out.connect(ctx.destination)
    const noise = (this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate))
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    this.engineGain = ctx.createGain()
    this.engineGain.gain.value = 0
    this.engineTone = ctx.createBiquadFilter()
    this.engineTone.type = 'lowpass'
    this.engineTone.Q.value = 1.5
    for (const [type, level] of [['sawtooth', 0.5], ['square', 0.28], ['triangle', 0.8]] as const) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = type
      g.gain.value = level
      o.connect(g).connect(this.engineTone)
      o.start()
      this.engine.push(o)
    }
    this.engineTone.connect(this.engineGain).connect(this.out)
    const band = (type: BiquadFilterType, f: number, q: number) => {
      const s = ctx.createBufferSource()
      s.buffer = noise
      s.loop = true
      const b = ctx.createBiquadFilter()
      b.type = type
      b.frequency.value = f
      b.Q.value = q
      const g = ctx.createGain()
      g.gain.value = 0
      s.connect(b).connect(g).connect(this.out)
      s.start(0, Math.random())
      return g
    }
    this.wind = band('bandpass', 620, 0.5)
    this.tire = band('bandpass', 1750, 5)
    this.jet = band('lowpass', 900, 0.7)
  }
  setMuted(muted: boolean) {
    this.muted = muted
    if (this.ctx) this.out.gain.setTargetAtTime(muted ? 0 : 0.5, this.ctx.currentTime, 0.05)
  }
  /** speed는 0~1, 전기차는 높고 매끄러운 소리 */
  drive(speed: number, gas: number, slip: number, boost: boolean, electric: boolean) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const v = Math.min(1.15, Math.abs(speed))
    const gears = [0, 0.16, 0.32, 0.5, 0.7, 0.9, 1.3]
    while (this.gear < 5 && v > gears[this.gear + 1] * 1.02) this.gear++
    while (this.gear > 0 && v < gears[this.gear] * 0.92) this.gear--
    const rev = electric ? 0.2 + v : 0.28 + 0.72 * ((v - gears[this.gear] * 0.55) / (gears[this.gear + 1] - gears[this.gear] * 0.55))
    const f = electric ? 120 + rev * 420 : 38 + rev * 118
    ;[1, 0.5, 2].forEach((k, i) => this.engine[i].frequency.setTargetAtTime(f * k, t, 0.05))
    this.engineTone.frequency.setTargetAtTime(220 + rev * 900 + gas * 700, t, 0.08)
    this.engineGain.gain.setTargetAtTime((electric ? 0.05 : 0.1) + gas * 0.09, t, 0.08)
    this.wind.gain.setTargetAtTime(v * v * 0.16, t, 0.2)
    this.tire.gain.setTargetAtTime(Math.min(0.24, Math.max(0, slip - 2.5) * 0.035), t, 0.06)
    this.jet.gain.setTargetAtTime(boost ? 0.34 : 0, t, 0.1)
  }
  private note(f: number, delay: number, length: number, volume: number, type: OscillatorType = 'triangle') {
    if (!this.ctx) return
    const t = this.ctx.currentTime + delay
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = type
    osc.frequency.value = f
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.linearRampToValueAtTime(volume, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0008, t + length)
    osc.connect(gain).connect(this.out)
    osc.start(t)
    osc.stop(t + length + 0.05)
  }
  crash(size: number) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const s = this.ctx.createBufferSource()
    s.buffer = this.noise
    const b = this.ctx.createBiquadFilter()
    b.type = 'lowpass'
    b.frequency.setValueAtTime(700 + size * 1600, t)
    b.frequency.exponentialRampToValueAtTime(120, t + 0.3)
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.15 + size * 0.5, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25 + size * 0.3)
    s.connect(b).connect(g).connect(this.out)
    s.start(t, Math.random())
    s.stop(t + 0.7)
  }
  private run = 0
  shell() {
    this.run = (this.run + 1) % 5
    this.note([784, 880, 988, 1175, 1319][this.run], 0, 0.28, 0.12)
  }
  count = (go: boolean) => this.note(go ? 880 : 440, 0, go ? 0.9 : 0.3, 0.24, 'square')
  award = () => [523, 784, 1047].forEach((f, i) => this.note(f, i * 0.08, 0.6, 0.16))
  finish = () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.note(f, i * 0.12, 1.4, 0.17))
  pause = () => void this.ctx?.suspend()
  stop() {
    void this.ctx?.close()
    this.ctx = null
  }
}
