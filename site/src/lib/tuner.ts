/** 이보다 느리면 한 단계 낮추고, 이보다 빠른 상태가 이어지면 한 단계 되돌려 봅니다(초당 화면 수). */
const SLOW = 42
const FAST = 54
const WARM = 1.5
const WINDOW = 1.2
const CALM = 12

/**
 * 기기 속도에 맞춰 그래픽 단계를 고릅니다. 0이 가장 선명하고 숫자가 클수록 가볍습니다.
 * 휴대폰은 찾은 단계를 브라우저에 적어 두고 다음에는 거기서 시작합니다.
 */
export class Tuner {
  level = 0
  private sum = 0
  private count = 0
  private wait = WARM
  private calm = 0
  private shown = 0
  private hitched = false
  private strikes: number[]

  constructor(
    private key: string,
    private levels: number,
    private lite: boolean,
    private apply: (level: number) => void
  ) {
    this.strikes = Array.from({ length: levels }, () => 0)
    if (!lite) return
    try {
      const saved = Number(localStorage.getItem(`pace-${key}`))
      if (Number.isInteger(saved) && saved > 0) this.level = Math.min(levels - 1, saved)
    } catch {
      /* 저장소를 쓸 수 없으면 가장 선명한 단계에서 시작합니다. */
    }
    // 지난번에 느렸던 단계는 이번에 한 번만 다시 해 봅니다.
    this.strikes.fill(1, 0, this.level)
  }

  /** 120Hz 휴대폰에서는 한 번 걸러 그려 열과 배터리를 아낍니다. 이번 차례를 건너뛰면 true */
  skip(now: number) {
    if (this.lite && now - this.shown < 10 && now >= this.shown) return true
    this.shown = now
    return false
  }

  /** 멈췄다가 다시 시작할 때 부릅니다. */
  rest() {
    this.sum = this.count = this.calm = 0
    this.wait = WARM
  }

  /** 노는 중의 화면마다 걸린 시간(초)을 알려 줍니다. */
  note(seconds: number) {
    if (seconds <= 0) return
    // 한 번 크게 멈춘 것(화면 전환 등)은 세지 않되, 거듭되면 느린 것으로 봅니다.
    const hitch = seconds > 0.5
    const again = this.hitched
    this.hitched = hitch
    if (hitch && !again) return
    if (this.wait > 0) {
      this.wait -= seconds
      return
    }
    this.sum += seconds
    this.count++
    if (this.sum < WINDOW) return
    const fps = this.count / this.sum
    this.sum = this.count = 0
    if (fps < SLOW) {
      this.calm = 0
      if (this.level >= this.levels - 1) return
      this.strikes[this.level]++
      this.move(this.level + (fps < SLOW / 2 && this.level < this.levels - 2 ? 2 : 1))
    } else if (fps < FAST) this.calm = 0
    else if (this.lite && this.level > 0 && this.strikes[this.level - 1] < 2 && (this.calm += WINDOW) >= CALM) this.move(this.level - 1)
  }

  private move(level: number) {
    this.level = level
    this.rest()
    this.apply(level)
    if (!this.lite) return
    try {
      localStorage.setItem(`pace-${this.key}`, String(level))
    } catch {
      /* 적지 못해도 이번 판에는 그대로 씁니다. */
    }
  }
}
