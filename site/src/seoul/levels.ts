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
  ['namsan', '팽이가 들이받으러 옵니다', [['top', 'top', 'top'], ['top', 'top', 'top', 'top']]],
  ['hongdae', '가오리가 두 발씩 쏩니다', [['ray', 'top', 'top'], ['ray', 'ray', 'top']]],
  ['assembly', '해파리가 탄을 흩뿌립니다', [['jelly', 'jelly', 'top', 'top'], ['ray', 'jelly', 'top', 'top']]],
  ['boramae', '잠자리가 쏜살같이 옮겨 다닙니다', [['fly', 'fly', 'top', 'top'], ['fly', 'fly', 'ray', 'jelly']]],
  ['b63', '마디벌레가 길을 막습니다', [['worm', 'top', 'top'], ['ray', 'ray', 'fly', 'fly']]],
  ['banpo', '무리가 커집니다', [['ray', 'ray', 'jelly', 'top', 'top', 'top'], ['fly', 'fly', 'fly', 'jelly', 'jelly']]],
  ['gangnam', '마디벌레와 떼가 번갈아 옵니다', [['fly', 'fly', 'ray', 'ray', 'top', 'top'], ['worm', 'fly', 'fly', 'top', 'top']]],
  ['forest', '이제 둘이 잇달아 들이받습니다', [['worm', 'ray', 'ray', 'top', 'top', 'top'], ['jelly', 'jelly', 'fly', 'fly', 'fly', 'top']]],
  ['bongeun', '쉴 틈이 없습니다', [['ray', 'ray', 'fly', 'fly', 'top', 'top', 'top'], ['worm', 'jelly', 'jelly', 'fly', 'fly', 'top', 'top']]],
  ['lotte', '대장이 마지막 길을 지킵니다', [['boss', 'top', 'top', 'top'], ['worm', 'fly', 'fly', 'fly', 'top', 'top', 'top']]]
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
