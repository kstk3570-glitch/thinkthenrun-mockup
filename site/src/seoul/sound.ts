/** 소리 파일 없이 만드는 바람 소리와 알림음 */
export class Sound {
  private ctx: AudioContext | null = null
  private out!: GainNode
  private wind!: GainNode
  private tone!: BiquadFilterNode
  private muted = false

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
    const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
    const data = noise.getChannelData(0)
    let low = 0
    for (let i = 0; i < data.length; i++) data[i] = (low += (Math.random() * 2 - 1 - low) * 0.18) * 2.4
    const source = ctx.createBufferSource()
    source.buffer = noise
    source.loop = true
    this.tone = ctx.createBiquadFilter()
    this.tone.type = 'bandpass'
    this.tone.Q.value = 0.5
    this.wind = ctx.createGain()
    this.wind.gain.value = 0
    source.connect(this.tone).connect(this.wind).connect(this.out)
    source.start()
  }
  setMuted(muted: boolean) {
    this.muted = muted
    if (this.ctx) this.out.gain.setTargetAtTime(muted ? 0 : 0.5, this.ctx.currentTime, 0.05)
  }
  /** ratio: 0 멈춤 ~ 1 가장 빠름 */
  blow(ratio: number) {
    if (!this.ctx) return
    this.wind.gain.setTargetAtTime(0.05 + ratio * 0.22, this.ctx.currentTime, 0.3)
    this.tone.frequency.setTargetAtTime(260 + ratio * 900, this.ctx.currentTime, 0.3)
  }
  private note(f: number, delay: number, length: number, volume: number) {
    if (!this.ctx) return
    const t = this.ctx.currentTime + delay
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = f
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.linearRampToValueAtTime(volume, t + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0008, t + length)
    osc.connect(gain).connect(this.out)
    osc.start(t)
    osc.stop(t + length + 0.05)
  }
  stamp = () => [523, 659, 784, 1047].forEach((f, i) => this.note(f, i * 0.11, 1.1, 0.2))
  finish = () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.note(f, i * 0.14, 1.8, 0.18))
  ring = () => [880, 1320].forEach((f, i) => this.note(f, i * 0.05, 0.3, 0.1))
  shutter = () => [1800, 900].forEach((f, i) => this.note(f, i * 0.06, 0.06, 0.16))
  pause = () => void this.ctx?.suspend()
  stop() {
    void this.ctx?.close()
    this.ctx = null
  }
}
