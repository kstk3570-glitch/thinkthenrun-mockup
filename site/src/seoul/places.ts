/** 여행지. 위치는 실제 경도와 위도입니다. */
export type Place = { id: string; name: string; lon: number; lat: number; r: number; note: string }

const LIST: [string, string, number, number, number, string][] = [
  ['palace', '경복궁', 126.977, 37.5786, 170, '1395년에 지은 조선의 첫 궁궐입니다. 가운데 큰 건물이 근정전입니다.'],
  ['bukchon', '북촌한옥마을', 126.985, 37.5822, 170, '경복궁과 창덕궁 사이에 기와집이 모여 있는 동네입니다.'],
  ['cheonggye', '청계천', 126.9805, 37.569, 150, '도로에 덮여 있던 물길을 걷어 내고 2005년에 다시 열었습니다.'],
  ['sungnyemun', '숭례문', 126.9753, 37.56, 130, '조선의 도성으로 들어가던 남쪽 정문입니다.'],
  ['namsan', 'N서울타워', 126.9882, 37.5512, 170, '남산 꼭대기에 있어 서울 어디서나 길잡이가 됩니다.'],
  ['ddp', '동대문디자인플라자', 127.0095, 37.5668, 190, '건축가 자하 하디드가 설계했고 2014년에 문을 열었습니다.'],
  ['hongdae', '홍대 거리', 126.9237, 37.5553, 170, '공연장과 카페, 옷가게가 골목마다 이어집니다.'],
  ['haneul', '하늘공원', 126.885, 37.5686, 230, '쓰레기 매립지였던 난지도를 공원으로 바꿔 2002년에 열었습니다.'],
  ['worldcup', '서울월드컵경기장', 126.8973, 37.5683, 190, '지붕이 전통 방패연을 닮았습니다.'],
  ['assembly', '국회의사당', 126.9142, 37.5319, 190, '둥근 지붕을 기둥 24개가 둘러싸고 있습니다.'],
  ['b63', '63빌딩', 126.9402, 37.5198, 150, '1985년에 완공된 금빛 빌딩입니다. 한강에 노을이 비칠 때 가 보세요.'],
  ['banpo', '반포대교 달빛무지개분수', 126.9962, 37.515, 260, '다리 양쪽으로 물줄기가 쏟아집니다. 밤에 오면 무지개색으로 빛납니다.'],
  ['boramae', '보라매공원', 126.9195, 37.493, 230, '공군사관학교가 있던 자리입니다. 다른 게임 “보라매 하원길”의 무대이기도 합니다.'],
  ['forest', '서울숲', 127.0374, 37.5444, 230, '한강과 중랑천이 만나는 곳에 2005년에 문을 연 공원입니다.'],
  ['gangnam', '강남역', 127.0276, 37.4979, 170, '높은 사무실 건물과 가게 간판이 큰길을 따라 늘어서 있습니다.'],
  ['bongeun', '봉은사와 코엑스', 127.0588, 37.5135, 190, '오래된 절과 유리 빌딩이 길 하나를 두고 마주 봅니다.'],
  ['olympic', '올림픽주경기장', 127.0728, 37.5158, 200, '1988년 서울올림픽 개막식이 열린 곳입니다.'],
  ['lotte', '롯데월드타워', 127.1026, 37.5126, 180, '높이 555m, 123층으로 서울에서 가장 높은 건물입니다.'],
  ['peace', '올림픽공원 평화의문', 127.1155, 37.5182, 170, '날개를 펼친 지붕 아래로 공원이 시작됩니다.'],
  ['bukhansan', '북한산 백운대', 126.978, 37.6587, 260, '북한산에서 가장 높은 봉우리로 836m입니다.'],
  ['gwanak', '관악산', 126.9637, 37.4453, 260, '서울 남쪽을 두른 바위산입니다. 높이는 632m입니다.']
]
export const PLACES: Place[] = LIST.map(([id, name, lon, lat, r, note]) => ({ id, name, lon, lat, r, note }))

const KX = Math.cos((37.56 * Math.PI) / 180) * 111320
/** 게임 좌표: x는 동쪽, y는 북쪽(m) */
export const spot = (p: Place) => ({ x: (p.lon - 126.99) * KX, y: (p.lat - 37.56) * 110990 })

export type Course = { id: string; name: string; note: string; stops: string[]; hour: number; from: [number, number]; heading: number }
export const COURSES: Course[] = [
  { id: 'old', name: '옛 서울 한 바퀴', note: '경복궁에서 남산까지 다섯 곳', stops: ['palace', 'bukchon', 'cheonggye', 'sungnyemun', 'namsan'], hour: 10, from: [-1150, 950], heading: 0 },
  { id: 'river', name: '한강 따라 노을까지', note: '하늘공원에서 서울숲까지 여섯 곳', stops: ['haneul', 'worldcup', 'assembly', 'b63', 'banpo', 'forest'], hour: 16.6, from: [-10200, 400], heading: 1.2 },
  { id: 'gangnam', name: '강남에서 잠실로', note: '강남역에서 평화의문까지 다섯 곳', stops: ['gangnam', 'bongeun', 'olympic', 'lotte', 'peace'], hour: 14, from: [2900, -7700], heading: 0.35 },
  { id: 'night', name: '서울 야경', note: '불 켜진 도시의 다섯 곳', stops: ['ddp', 'namsan', 'banpo', 'gangnam', 'lotte'], hour: 20.6, from: [2300, 1600], heading: 3.7 }
]
/** 코스 없이 나는 여행은 낮의 서울광장 위에서 시작합니다. */
export const FREE: Course = { id: 'free', name: '자유롭게 날기', note: '서울 어디든', stops: [], hour: 11, from: [-1050, 150], heading: 0.1 }

/** 드론 무리와 대장을 차례로 떨어뜨리는 게임. 해 질 녘 한강 위에서 시작합니다. */
export const BATTLE: Course = { id: 'battle', name: '하늘 지키기', note: '드론 다섯 무리와 대장을 불로 격추', stops: [], hour: 18.3, from: [-4300, -3500], heading: 1.75 }

/** Blender로 만든 명소가 놓이는 자리 [모델, x, y, 회전(도)] */
export const LANDMARKS: [string, number, number, number][] = [
  ['ntower', -159, -972, 0],
  ['lotte', 9941.6, -5267.4, 22.7],
  ['b63', -4390, -4456, 38.4],
  ['assembly', -6687.5, -3127, 38.1],
  ['palace', -1148, 2058, -2.3],
  ['gwanghwamun', -1163.4, 1767.8, -1.5],
  ['sungnyemun', -1292, -1.4, -41.7],
  ['heunginjimun', 1743, 1237, 99.4],
  ['gyeonghoeru', -1238.4, 2192, -2],
  ['ddp', 1715, 779, 104.6],
  ['olympic', 7306, -4899.5, 15.5],
  ['worldcup', -8184, 921, 74.7],
  ['peace', 11065.5, -4627, 110]
]
/** 반포대교 분수가 나오는 구간 */
export const FOUNTAIN = { from: [455, -4740], to: [660, -5275] } as const
