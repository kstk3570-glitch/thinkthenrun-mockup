/** 들를 곳. 마지막으로 고른 곳에서 하루가 기다립니다. 건물 입구의 자리는 map.json의 stops에 있습니다. */
export type StopKind = 'gate' | 'station' | 'kiosk' | 'school' | 'open'
export type Stop = {
  id: string
  name: string
  /** 입구에 거는 간판 */
  sign?: string
  /** 간판 바탕색 */
  tint?: string
  note: string
  kind: StopKind
  /** 지도에 없는 자리: 동쪽, 북쪽, 앞이 향하는 방향(라디안, 동쪽이 0) */
  spot?: [number, number, number]
  who: [model: string, title: string]
  /** 중간에 들를 때 받는 것과 그때 듣는 말 */
  item: string
  say: string
  /** 하루가 여기서 기다릴 때 듣는 말 */
  meet: string
}

const S = -Math.PI / 2

export const STOPS: Stop[] = [
  { id: 'care', name: '돌봄교실', note: '공원 안 이야기 속 장소', kind: 'school', spot: [0, 196, S], who: ['teacher', '돌봄 선생님'], item: '하루의 가방', say: '하루 가방이 여기 있었네요. 챙겨 가세요.', meet: '하루야, 데리러 오셨다!' },
  { id: 'grade', name: '초등학교', sign: '초등학교', tint: '#1f6b4f', note: '공원 북서쪽', kind: 'gate', who: ['teacher', '담임 선생님'], item: '하루의 알림장', say: '알림장을 두고 갔더라고요. 눈길 조심하세요.', meet: '눈이 많이 와서 교실에서 같이 기다렸어요.' },
  { id: 'middle', name: '중학교', sign: '중학교', tint: '#24508c', note: '공원 북쪽 언덕 너머', kind: 'gate', who: ['teacher', '동아리 선생님'], item: '합창단 악보', say: '하루 형이 두고 간 악보예요. 전해 주세요.', meet: '하루가 형 합창 연습을 끝까지 들었어요.' },
  { id: 'high', name: '고등학교', sign: '고등학교', tint: '#4b3a7a', note: '공원 서쪽, 가장 먼 길', kind: 'gate', who: ['staff', '학교 지킴이'], item: '체육관 열쇠', say: '이 먼 데까지 눈을 헤치고 오셨네요.', meet: '하루가 체육관에서 누나들이랑 놀고 있었어요.' },
  { id: 'hospital', name: '보라매병원', sign: '병원', tint: '#0f6f7c', note: '집 바로 북쪽', kind: 'gate', who: ['doctor', '의사 선생님'], item: '할머니 진료 예약표', say: '할머니 다음 진료 날짜예요. 꼭 전해 주세요.', meet: '하루는 감기가 다 나았어요. 따뜻하게 입혀 주세요.' },
  { id: 'pharmacy', name: '약국', sign: '약국', tint: '#157a3c', note: '집 뒤쪽 거리', kind: 'gate', who: ['doctor', '약사'], item: '감기약', say: '하루 감기약이에요. 저녁 먹고 한 숟갈씩요.', meet: '하루가 비타민을 벌써 두 개나 먹었어요.' },
  { id: 'hospst', name: '보라매병원역', sign: '보라매병원역', note: '신림선, 병원 앞', kind: 'station', spot: [352, 14, -1.77], who: ['staff', '역무원'], item: '잃어버린 교통카드', say: '유실물로 들어온 카드예요. 이름이 하루네요.', meet: '하루가 전광판 앞에서 얌전히 기다렸어요.' },
  { id: 'parkst', name: '보라매공원역', sign: '보라매공원역', note: '신림선, 공원 북서쪽', kind: 'station', spot: [-137, 300, -1.25], who: ['staff', '역무원'], item: '할머니가 보낸 귤', say: '할머니가 열차 편에 맡기신 귤 상자예요.', meet: '하루가 방금 열차에서 내렸어요.' },
  { id: 'youth', name: '청소년센터', sign: '청소년센터', tint: '#a3481c', note: '공원 동쪽', kind: 'gate', who: ['clerk', '센터 선생님'], item: '하루가 만든 로봇', say: '로봇 만들기 시간에 하루가 만든 거예요. 이건 착한 로봇입니다.', meet: '하루가 로봇을 완성할 때까지 안 간대요.' },
  { id: 'safety', name: '안전체험관', sign: '안전체험관', tint: '#8a6a10', note: '공원 서쪽 연못 위', kind: 'gate', who: ['fighter', '체험관 대원'], item: '하루의 안전 수료증', say: '하루가 소화기 쓰는 법을 제일 잘했어요.', meet: '하루가 지진 대피 훈련을 막 마쳤어요.' },
  { id: 'fire', name: '소방서', sign: '소방서', tint: '#a81f1a', note: '공원 북서쪽 길 건너', kind: 'gate', who: ['fighter', '소방관'], item: '집에 둘 소화기', say: '로봇들을 멈춰 주셔서 고맙습니다. 소화기 하나 가져가세요.', meet: '하루가 소방차에 한 번 타 봤답니다.' },
  { id: 'gym', name: '체육센터', sign: '체육센터', tint: '#1d5f9e', note: '소방서 옆', kind: 'gate', who: ['clerk', '수영 선생님'], item: '젖은 수영복 가방', say: '하루 수영 가방이에요. 아직 좀 젖었어요.', meet: '하루가 오늘 처음으로 물에 떴어요!' },
  { id: 'store', name: '백화점', sign: '백화점', tint: '#7a1740', note: '집 남동쪽 큰길', kind: 'gate', who: ['clerk', '안내 직원'], item: '하루의 새 장갑', say: '주문하신 어린이 장갑입니다. 포장해 두었어요.', meet: '하루가 안내 데스크에서 사탕을 받았어요.' },
  { id: 'weather', name: '기상청', sign: '기상청', tint: '#27406e', note: '공원 서쪽 언덕 아래', kind: 'gate', who: ['staff', '예보관'], item: '내일 날씨표', say: '내일은 갭니다. 눈사람은 오늘 밤에 만드세요.', meet: '하루가 눈이 왜 오는지 다 물어봤어요.' },
  { id: 'air', name: '에어파크', note: '전시 비행기 사이', kind: 'open', spot: [20, 147, S], who: ['grandpa', '할아버지'], item: '하루의 비행기 그림', say: '이 그림이 눈밭에 떨어져 있더구나.', meet: '하루가 비행기 이름을 다 외웠더구나.' },
  { id: 'pond', name: '연못 정자', note: '공원 남서쪽', kind: 'open', spot: [-245.5, -168, 0], who: ['grandpa', '할아버지'], item: '따뜻한 군고구마', say: '고구마가 아직 따끈해. 하루랑 나눠 먹어.', meet: '하루랑 연못 언 걸 구경하고 있었지.' },
  { id: 'kiosk', name: '공원 매점', sign: '공원 매점', tint: '#8f2c14', note: '잔디광장 남쪽', kind: 'kiosk', spot: [47, -138, 1.38], who: ['clerk', '매점 주인'], item: '따뜻한 호빵', say: '호빵 나왔습니다. 로봇 오기 전에 얼른요!', meet: '하루가 호빵을 하나 남겨 뒀대요.' }
]
export const MOST = 4
