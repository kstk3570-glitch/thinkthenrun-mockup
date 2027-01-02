import type { Kind } from './drones'
import { PLACES, spot, type Place } from './places'

/** 한 단계의 난이도. 드론 무리는 목적지에 닿을 때까지 차례로 되풀이해 나타난다. */
export type Rules = {
  waves: Kind[][]
  /** 드론 체력, 탄 쏘는 간격, 맞았을 때 피해의 배수 */
  tough: number
  calm: number
  hurt: number
  /** 다음 무리까지 쉬는 시간(초) */
  rest: number
  /** 들이받기: 간격(초), 미리 알리는 시간(초), 빠르기(m/s), 따라 꺾는 힘(rad/s), 한 번에 오는 수 */
  ram: { gap: number; warn: number; pace: number; turn: number; crew: number }
}
export type Level = { n: number; place: Place; hour: number; note: string; rules: Rules }

// 앞 단계의 목적지가 다음 단계의 출발지다.
const LIST: [string, string, Kind[][]][] = [
  ['namsan', '레이싱 드론이 들이받으러 옵니다', [['quad', 'quad', 'quad'], ['quad', 'quad', 'quad', 'quad']]],
  ['hongdae', '날개형 드론이 두 발씩 쏩니다', [['wing', 'quad', 'quad'], ['wing', 'wing', 'quad']]],
  ['assembly', '방제 드론이 탄을 흩뿌립니다', [['spray', 'spray', 'quad', 'quad'], ['wing', 'spray', 'quad', 'quad']]],
  ['boramae', '촬영 드론과 기둥 드론이 나타납니다', [['cam', 'cam', 'quad', 'quad'], ['coax', 'coax', 'cam', 'spray']]],
  ['b63', '행렬 드론이 길을 막습니다', [['train', 'quad', 'quad'], ['heli', 'wing', 'cam', 'coax']]],
  ['banpo', '헬기형 드론이 잇달아 쏩니다', [['heli', 'heli', 'spray', 'quad', 'quad', 'quad'], ['cam', 'cam', 'coax', 'coax', 'wing']]],
  ['gangnam', '택배 드론이 큰 탄을 떨어뜨립니다', [['cargo', 'cam', 'wing', 'wing', 'quad', 'quad'], ['train', 'cargo', 'coax', 'quad', 'quad']]],
  ['forest', '틸트로터 드론이 오고, 이제 둘이 잇달아 들이받습니다', [['tilt', 'tilt', 'heli', 'quad', 'quad', 'quad'], ['train', 'spray', 'cam', 'cam', 'quad']]],
  ['bongeun', '온갖 드론이 쉴 틈 없이 옵니다', [['tilt', 'heli', 'cargo', 'cam', 'coax', 'quad', 'quad'], ['train', 'wing', 'spray', 'cam', 'tilt', 'quad', 'quad']]],
  ['lotte', '모함이 마지막 길을 지킵니다', [['boss', 'quad', 'quad', 'quad'], ['train', 'tilt', 'heli', 'cam', 'cargo', 'quad', 'quad']]]
]

export const LEVELS: Level[] = LIST.map(([id, note, waves], i) => {
  const k = i / (LIST.length - 1)
  const mix = (a: number, b: number) => a + (b - a) * k
  return {
    n: i + 1,
    place: PLACES.find((p) => p.id === id)!,
    hour: mix(9.5, 21),
    note,
    rules: {
      waves,
      tough: mix(0.75, 1.15),
      calm: mix(1.9, 0.62),
      hurt: mix(0.7, 1.35),
      rest: mix(6, 2),
      ram: { gap: mix(7, 5), warn: mix(1.7, 1.15), pace: mix(50, 70), turn: mix(0.22, 0.46), crew: i < 7 ? 1 : 2 }
    }
  }
})

/** 단계가 시작되는 자리와 목적지를 향한 방향 */
export function startOf({ n, place }: Level) {
  const from = n > 1 ? spot(LEVELS[n - 2].place) : { x: -1150, y: 2400 }
  const to = spot(place)
  return { ...from, heading: Math.atan2(to.x - from.x, to.y - from.y) }
}
