import type { Ground } from './world'

export type Point = [number, number]
const STEP = 2

/** 2m 칸 위에서 가장 걷기 좋은 길을 찾습니다. 길과 차도를 먼저 고르고, 나무 사이는 꼭 필요할 때만 지납니다. */
export class Router {
  private n: number
  private cost: Float32Array
  private memo = new Map<string, Point[]>()

  constructor(ground: Ground, private x0: number, private y0: number, private size: number, easy: (x: number, n: number) => boolean) {
    const n = (this.n = Math.floor(size / STEP))
    this.cost = new Float32Array(n * n)
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const [x, y] = this.at(i, j)
        this.cost[j * n + i] = ground.free(x, -y, 0.62) ? (easy(x, y) ? 1 : 1.9) : 0
      }
  }

  private at(i: number, j: number): Point {
    return [this.x0 + (i + 0.5) * STEP, this.y0 + this.size - (j + 0.5) * STEP]
  }

  private cell([x, y]: Point) {
    const { n, cost } = this
    const i = Math.floor((x - this.x0) / STEP)
    const j = Math.floor((this.y0 + this.size - y) / STEP)
    let best = -1
    let gap = Infinity
    for (let b = -6; b <= 6; b++)
      for (let a = -6; a <= 6; a++) {
        const k = (j + b) * n + i + a
        if (i + a < 0 || i + a >= n || !(cost[k] > 0) || a * a + b * b >= gap) continue
        gap = a * a + b * b
        best = k
      }
    return best
  }

  find(from: Point, to: Point): Point[] {
    const key = `${from.map(Math.round)}|${to.map(Math.round)}`
    const known = this.memo.get(key)
    if (known) return known
    const { n, cost } = this
    const start = this.cell(from)
    const goal = this.cell(to)
    if (start < 0 || goal < 0) return [from, to]
    const far = new Float32Array(n * n).fill(Infinity)
    const back = new Int32Array(n * n).fill(-1)
    const gx = goal % n
    const gy = Math.floor(goal / n)
    const left = (k: number) => Math.hypot((k % n) - gx, Math.floor(k / n) - gy)
    const heap: [number, number][] = [[left(start), start]]
    far[start] = 0
    while (heap.length) {
      const [f, k] = heap[0]
      const last = heap.pop()!
      if (heap.length) {
        let i = 0
        for (;;) {
          let c = i * 2 + 1
          if (c >= heap.length) break
          if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++
          if (heap[c][0] >= last[0]) break
          heap[i] = heap[c]
          i = c
        }
        heap[i] = last
      }
      if (k === goal) break
      if (f > far[k] + left(k) + 1e-3) continue
      const x = k % n
      const y = Math.floor(k / n)
      for (let b = -1; b <= 1; b++)
        for (let a = -1; a <= 1; a++) {
          const u = x + a
          const v = y + b
          if ((!a && !b) || u < 0 || v < 0 || u >= n || v >= n) continue
          const m = v * n + u
          if (!cost[m] || (a && b && (!cost[y * n + u] || !cost[v * n + x]))) continue
          const d = far[k] + (a && b ? 1.4142 : 1) * (cost[m] + cost[k]) * 0.5
          if (d >= far[m] - 1e-4) continue
          far[m] = d
          back[m] = k
          // 위로 올리기
          let i = heap.length
          const item: [number, number] = [d + left(m), m]
          heap.push(item)
          while (i) {
            const up = (i - 1) >> 1
            if (heap[up][0] <= item[0]) break
            heap[i] = heap[up]
            i = up
          }
          heap[i] = item
        }
    }
    const path: Point[] = []
    for (let k = goal; k >= 0; k = back[k]) path.push(this.at(k % n, Math.floor(k / n)))
    path.reverse()
    // 지그재그를 부드럽게
    const soft = path.map((_, i): Point => {
      let x = 0
      let y = 0
      let c = 0
      for (let j = Math.max(0, i - 2); j <= Math.min(path.length - 1, i + 2); j++, c++) {
        x += path[j][0]
        y += path[j][1]
      }
      return [x / c, y / c]
    })
    const out: Point[] = [from, ...soft.slice(1, -1), to]
    this.memo.set(key, out)
    return out
  }
}

export const lengthOf = (path: Point[]) => path.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0), 0)

/** 길을 따라 d미터 간 자리와 그때의 방향 */
export function along(path: Point[], d: number): { p: Point; dir: Point; i: number } {
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (d <= l || i === path.length - 1) {
      const t = l ? Math.min(1, d / l) : 0
      return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], dir: l ? [(b[0] - a[0]) / l, (b[1] - a[1]) / l] : [0, 1], i }
    }
    d -= l
  }
  return { p: path[0], dir: [0, 1], i: 0 }
}
