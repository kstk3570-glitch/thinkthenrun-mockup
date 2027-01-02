// 공공데이터포털의 대학별 학과 자료를 src/content/departments.json으로 줄입니다.
// 사용: node scripts/build-departments.mjs <학과 자료.json> <학교 자료.json> ["기준일"]
// 학과 자료 https://www.data.go.kr/data/15107737/standard.do
// 학교 자료 https://www.data.go.kr/data/15107736/standard.do (홈페이지 주소를 씁니다)
// 내려받는 파일은 5만 건에서 잘리고 겹치는 줄이 많습니다. 학교 이름, 단과대학 이름으로 조회해 빠진 줄을 채워야 합니다.
import fs from 'node:fs'

/** 학과 묶음 id: [이름에 이 말이 있으면 넣고, 이 말이 있으면 뺍니다]. id는 src/lib/career.ts의 MAJORS와 같습니다. */
const RULES = {
  kor: ['국어국문|한국어문|한국언어문', '교육'],
  eng: ['영어영문|영미(어|언|문)|영문학|영어학', '교육'],
  his: ['사학(과|전공|부|$)|역사(?!회)|동양사|서양사', '교육|군사|경호|수사|목사|조사|건축|경찰'],
  phi: ['철학', '교육'],
  lis: ['문헌정보', '교육'],
  biz: ['^(글로벌|융합|스마트)?경영학(과|부|전공|$|\\()', '관광|회계|호텔'],
  eco: ['경제학|경제통상|경제금융|금융경제', '농업|식품|자원|가정|축산|교육|소비자|산림|사회적|수산'],
  acc: ['회계(?!열)|세무'],
  law: ['^법(학|무)|법학(과|부|전공)'],
  psy: ['심리'],
  soc: ['사회복지'],
  media: ['미디어커뮤|언론|신문방송|커뮤니케이션학|광고홍보|미디어학', '디자인|시각|교육'],
  adm: ['행정학', '경찰|의료|보건|병원|교육|소방|군|비서|항공|부동산'],
  police: ['경찰'],
  tour: ['관광', '교육'],
  elem: ['초등교육', '특수'],
  early: ['유아교육', '특수'],
  spec: ['특수교육'],
  teach: ['(국어|영어|수학|역사|사회|지리|윤리|물리|화학|생물|지구과학|과학|컴퓨터|가정|음악|미술|체육|기술|한문)교육', '유아|특수|초등|평생'],
  cs: ['컴퓨터(공|과학|소프트|정보|학|융합|응용|·|및)|소프트웨어|SW융합(학|대)|^컴퓨터', '교육|디자인|그래픽|게임'],
  ai: ['인공지능|AI(융합)?(학|공학|소프트|컴퓨터|데이터|전공|융합학|융합전공)|데이터(사이언스|과학|공학)|빅데이터', '디자인|경영|마케팅|헬스|뷰티|교육'],
  sec: ['정보보(호|안)|사이버보안|사이버국방|융합보안|보안공학|산업보안'],
  ee: ['전자|전기', '상거래|교육|자동차|기계'],
  semi: ['반도체'],
  mech: ['기계(공|시스템|설계|융합|자동|로봇|과)|자동차|모빌리티|기계·', '교육|디자인|튜닝|판매'],
  aero: ['항공(정비|기계|우주|시스템공)', '교육'],
  che: ['화학공|화공|화학생명공'],
  mat: ['신소재|재료공|고분자', '교육|인테리어'],
  arch: ['건축', '교육'],
  civ: ['토목|건설(환경|시스템|공|정보)|사회인프라|도시공', '교육|기계'],
  ind: ['산업(경영)?공|산업(경영)?시스템|시스템경영공', '디자인'],
  env: ['환경(공|과학|생태|학|에너지|안전|시스템|보건)', '건설환경|토목|디자인|조경|생활|가정|건축|교육|지구|주거'],
  fire: ['소방'],
  math: ['(?<!풍)수학(과|전공|부|$)|수리(과학|데이터|통계)', '교육'],
  stat: ['통계', '교육'],
  phys: ['물리학|응용물리|물리(과|전공|$)', '치료|교육'],
  chem: ['(?<![문만영])화학(과|전공|부|$)|응용화학', '교육|공학'],
  bio: ['생명(과학|공학|시스템|정보|융합)|생물(학|과)|바이오(생명|공학|과학|의약|융합|시스템)|분자생', '교육|화학생명공|화공생명'],
  food: ['식품영양|영양학', '교육'],
  vet: ['수의(예|학)'],
  med: ['^의(예|학)(과|부|전공|$)'],
  dent: ['^치의(예|학)'],
  kmed: ['^한의(예|학)'],
  phar: ['^(약학|제약학(과|전공)|미래산업약학)'],
  nurs: ['간호(학|과|대)', '동물|조무'],
  pt: ['물리치료|작업치료'],
  mlt: ['임상병리|방사선'],
  vis: ['시각(디|정|커|영|융|매)|그래픽디자인|커뮤니케이션디자인|산업디자인|제품디자인|^디자인(학|과|전공)|UX', '패션|실내|헤어|뷰티|교육'],
  anim: ['애니메이션|영상(디자인|학|제작|콘텐츠|편집|예술|미디어)|만화|웹툰', '교육|의학'],
  mus: ['음악|피아노|성악|작곡|관현악|기악|국악', '교육|치료'],
  pe: ['체육|스포츠|운동(처방|재활|건강)', '교육'],
  act: ['연극|영화|연기|뮤지컬', '교육'],
  cook: ['조리|외식|제과', '교육'],
}

const HEADERS = {
  SCHL_NM: '학교명', SCHL_SE_NM: '학교구분명', CTPV_NM: '시도명', DEG_CRSE_CRS_NM: '학위과정명', SCSBJT_STTS_NM: '학과상태명',
  SCSBJT_NM: '학과명', MTCLTN_FXNO_CNT: '입학정원수', GRA_CNT: '졸업자수', HMPG_ADDR: '홈페이지주소'
}
const read = (file) => {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'))
  return (Array.isArray(data) ? data : data.records).map((row) =>
    Object.fromEntries(Object.entries(HEADERS).map(([code, name]) => [code, String(row[code] ?? row[name] ?? '')]))
  )
}
const most = (values) => {
  const count = new Map()
  values.forEach((value) => count.set(value, (count.get(value) ?? 0) + 1))
  return [...count].sort((a, b) => b[1] - a[1])[0][0]
}
const REGION = { 충청남도: '충남', 충청북도: '충북', 경상남도: '경남', 경상북도: '경북', 전라남도: '전남', 전라북도: '전북', 전북특별자치도: '전북' }
const region = (name) => REGION[name] ?? name.slice(0, 2)
const url = (address) => {
  const first = address.trim().split(/[ ,]/)[0]
  const full = first && !/^https?:/.test(first) ? `http://${first}` : first
  return /^https?:\/\/[\w.-]+\.[a-z]+/i.test(full) ? full : ''
}

const [rowsFile, schoolsFile, asOf = '2026년 3월 18일'] = process.argv.slice(2)
const open = read(rowsFile).filter(
  (row) => /학사/.test(row.DEG_CRSE_CRS_NM) && !/대학원/.test(row.SCHL_NM + row.SCHL_SE_NM) && row.SCSBJT_STTS_NM !== '폐과'
)
const bySchool = new Map()
open.forEach((row) => bySchool.set(row.SCHL_NM, [...(bySchool.get(row.SCHL_NM) ?? []), row]))
// 정원도 졸업생도 전혀 없는 학교는 문을 닫았거나 이름이 바뀐 학교입니다. 호서대는 자료에 숫자가 비어 있어 남깁니다.
for (const [name, rows] of bySchool) {
  if (name !== '호서대학교' && !rows.some((row) => Number(row.MTCLTN_FXNO_CNT) || Number(row.GRA_CNT))) bySchool.delete(name)
}
const home = new Map(read(schoolsFile).filter((row) => row.HMPG_ADDR).map((row) => [row.SCHL_NM, row.HMPG_ADDR]))
const names = [...bySchool.keys()].sort((a, b) => a.localeCompare(b, 'ko'))
const isTeachers = (row) => row.SCHL_SE_NM === '교육대학' || row.SCHL_NM === '경인교육대학교'

const schools = names.map((name) => {
  const rows = bySchool.get(name)
  const kind = most(rows.map((row) => row.SCHL_SE_NM))
  return [name, region(most(rows.map((row) => row.CTPV_NM))), /사이버|방송통신/.test(kind) ? 'c' : /전문대학$|기능/.test(kind) ? '2' : '4', url(home.get(name) ?? '')]
})
const majors = Object.entries(RULES).map(([id, [yes, no]]) => {
  const include = new RegExp(yes)
  const exclude = no && new RegExp(no)
  const list = names.flatMap((name, i) => {
    const found = new Map()
    for (const row of bySchool.get(name)) {
      // 교육대학은 과목 이름으로 나뉘어 있어도 모두 초등교육입니다.
      const label = isTeachers(row) ? '초등교육 과정' : row.SCSBJT_NM.replace(/\s+/g, ' ').trim()
      const fits = isTeachers(row) ? id === 'elem' : include.test(label) && !(exclude && exclude.test(label))
      if (fits) found.set(label.replace(/ /g, ''), label)
    }
    const all = [...found.values()]
    const small = all.filter((label) => !/대학$/.test(label))
    return all.length ? [[i, (small.length ? small : all).sort((a, b) => a.length - b.length || a.localeCompare(b, 'ko'))]] : []
  })
  return [id, list]
})

// 한 줄에 학교 하나씩 적어 나중에 무엇이 바뀌었는지 볼 수 있게 합니다.
const text = JSON.stringify
fs.writeFileSync(
  'src/content/departments.json',
  `{\n"asOf":${text(asOf)},\n"schools":[\n${schools.map(text).join(',\n')}\n],\n"majors":{\n${majors
    .map(([id, list]) => `${text(id)}:${text(list)}`)
    .join(',\n')}\n}\n}\n`
)
console.log(`학교 ${schools.length}곳, 학과 묶음 ${majors.length}개`)
