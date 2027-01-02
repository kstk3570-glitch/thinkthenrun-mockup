/** 소리 파일 없이 만드는 바람 소리와 알림음 */
export class Sound {
  private ctx: AudioContext | null = null
  private out!: GainNode
  private wind!: GainNode
  private tone!: BiquadFilterNode
  private beat!: GainNode
  private flame!: GainNode
  private noise!: AudioBuffer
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
    this.noise = noise
    const source = ctx.createBufferSource()
    source.buffer = noise
    source.loop = true
    this.tone = ctx.createBiquadFilter()
    this.tone.type = 'bandpass'
    this.tone.Q.value = 0.5
    this.wind = ctx.createGain()
    this.wind.gain.value = 0
    const deep = ctx.createBiquadFilter()
    deep.type = 'lowpass'
    deep.frequency.value = 210
    this.beat = ctx.createGain()
    this.beat.gain.value = 0
    // 불 뿜는 소리: 낮은 울림에 거친 바람을 섞는다.
    const rough = ctx.createBiquadFilter()
    rough.type = 'lowpass'
    rough.frequency.value = 900
    this.flame = ctx.createGain()
    this.flame.gain.value = 0
    source.connect(rough).connect(this.flame).connect(this.out)
    source.connect(deep).connect(this.beat).connect(this.out)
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
  /** 큰 날개가 공기를 미는 소리 */
  flap(power: number) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    this.beat.gain.cancelScheduledValues(t)
    this.beat.gain.setTargetAtTime(0.16 + power * 0.34, t, 0.07)
    this.beat.gain.setTargetAtTime(0, t + 0.2, 0.13)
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
  roar(power: number) {
    if (this.ctx) this.flame.gain.setTargetAtTime(power * 0.85, this.ctx.currentTime, power ? 0.05 : 0.14)
  }
  /** 터지는 소리. size 0~1 */
  boom(size: number) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const source = this.ctx.createBufferSource()
    source.buffer = this.noise
    source.playbackRate.value = 1.25 - size * 0.6
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1500, t)
    filter.frequency.exponentialRampToValueAtTime(90, t + 0.5 + size)
    const gain = this.ctx.createGain()
    gain.gain.setValueAtTime(0.5 + size * 0.7, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7 + size * 1.3)
    source.connect(filter).connect(gain).connect(this.out)
    source.start(t, Math.random())
    source.stop(t + 0.8 + size * 1.4)
  }
  zap = () => this.note(620 + Math.random() * 160, 0, 0.16, 0.05)
  hurt = () => [150, 96].forEach((f, i) => this.note(f, i * 0.06, 0.34, 0.34))
  alarm = (big: boolean) => (big ? [196, 185, 196, 147] : [392, 523]).forEach((f, i) => this.note(f, i * (big ? 0.2 : 0.12), big ? 0.7 : 0.4, 0.15))
  /** 들이받기 직전의 경고 */
  dive = () => [740, 740, 988].forEach((f, i) => this.note(f, i * 0.13, 0.16, 0.16))
  /** 추락하며 낮아지는 소리 */
  plunge = () => Array.from({ length: 12 }, (_, i) => this.note(520 * Math.pow(0.88, i), i * 0.2, 0.34, 0.12))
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
