/** 너울 레이스의 차. 모두 새로 지은 이름과 모양입니다. 모델은 blender/race/cars.py가 만듭니다. */
export type CarSpec = {
  id: string
  name: string
  note: string
  price: number
  /** 최고 속도(km/h) */
  top: number
  /** 출발 가속도(m/s²) */
  acc: number
  /** 옆으로 버티는 힘(m/s²) */
  grip: number
  /** 흙길에서 남는 힘 0~1 */
  off: number
  color: string
}

export const CARS: CarSpec[] = [
  { id: 'pebble', name: '조약돌', note: '작고 가벼워 골목에서 잘 돕니다. 처음부터 가지고 있습니다.', price: 0, top: 168, acc: 8.2, grip: 14.5, off: 0.45, color: '#F0653A' },
  { id: 'breeze', name: '산들바람', note: '지붕에 파도판을 얹은 왜건. 무게가 고르게 실려 미끄러질 때 다루기 쉽습니다.', price: 900, top: 182, acc: 8.8, grip: 14.8, off: 0.55, color: '#2F9C95' },
  { id: 'gull', name: '갈매기', note: '낮고 가벼운 쿠페. 코너에서 빠릅니다.', price: 1800, top: 204, acc: 10.2, grip: 16.4, off: 0.35, color: '#EDEFF3' },
  { id: 'boulder', name: '너럭바위', note: '큰 바퀴를 단 짐차. 모래밭과 풀밭에서도 느려지지 않습니다.', price: 2600, top: 190, acc: 10.6, grip: 14.6, off: 0.95, color: '#C98A2B' },
  { id: 'cloud', name: '먹구름', note: '힘이 넘치는 긴 보닛. 직선에서 밀어붙입니다.', price: 4500, top: 232, acc: 12.6, grip: 15.2, off: 0.35, color: '#3A4160' },
  { id: 'swallow', name: '제비', note: '둘로 갈라진 꼬리로 바닥에 붙어 달리는 경주차입니다.', price: 7000, top: 248, acc: 13.4, grip: 18.6, off: 0.25, color: '#1F57C9' },
  { id: 'bolt', name: '번갯불', note: '소리 없이 튀어 나가는 전기차. 너울시에서 가장 빠릅니다.', price: 12000, top: 276, acc: 16.2, grip: 19.2, off: 0.3, color: '#B7DB2C' }
]
/** 길에 다니는 차 */
export const TRAFFIC = ['sedan', 'van', 'pebble', 'breeze']
export const COLORS = ['#F0653A', '#E23B4E', '#F2B632', '#B7DB2C', '#2F9C95', '#1F57C9', '#7C56C8', '#3A4160', '#EDEFF3']
export const carOf = (id: string) => CARS.find((c) => c.id === id) ?? CARS[0]

export type Course = { id: string; name: string; note: string; nodes: string[]; laps: number; prize: number; skill: number; rivals: string[] }

/** nodes는 map.ts의 교차로 이름. 마지막에서 처음으로 이어지는 고리입니다. */
export const COURSES: Course[] = [
  { id: 'city', name: '빌딩숲 두 바퀴', note: '넓은 도심 길, 직각 코너', laps: 2, prize: 500, skill: 0.75, nodes: ['g03', 'g13', 'g23', 'g33', 'g43', 'g42', 'g41', 'g31', 'g30', 'g20', 'g10', 'g00', 'g01', 'g02'], rivals: ['pebble', 'breeze', 'pebble', 'breeze', 'gull'] },
  { id: 'harbor', name: '다리 건너 항구', note: '긴 다리와 컨테이너 부두', laps: 2, prize: 800, skill: 0.86, nodes: ['g43', 'e3', 'e2', 'e1', 'h2', 'g40', 'g41', 'g42'], rivals: ['breeze', 'gull', 'boulder', 'gull', 'cloud'] },
  { id: 'hill', name: '바람고개', note: '풍차 언덕을 넘는 굽잇길', laps: 1, prize: 1000, skill: 0.91, nodes: ['g02', 'g03', 'w1', 'w2', 'w3', 'w4', 'n1', 'm1', 'g00', 'g01'], rivals: ['gull', 'cloud', 'boulder', 'cloud', 'swallow'] },
  { id: 'island', name: '너울섬 일주', note: '섬 전체를 도는 가장 긴 코스', laps: 1, prize: 1800, skill: 0.97, nodes: ['g13', 'g03', 'w1', 'w2', 'w3', 'w4', 'n1', 'n2', 'n3', 'n4', 'e1', 'e2', 'e3', 'g43', 'g33', 'g23'], rivals: ['cloud', 'swallow', 'cloud', 'swallow', 'bolt'] }
]
/** 1등부터 6등까지 받는 비율 */
export const SHARE = [1, 0.6, 0.4, 0.2, 0.15, 0.1]
export const RIVAL_NAMES = ['파도', '등대', '소금', '돛단배', '물안개']
export const clockOf = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, '0')}`
