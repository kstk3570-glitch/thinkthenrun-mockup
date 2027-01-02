import { JOBS, TYPES, rateText, similarity, topTypes, type Job } from './career'

/**
 * 16유형을 고른 사람에게 묻는 질문입니다. 다섯 개 가운데 세 개가 네 글자에 따라 달라집니다.
 * 이 사이트에서 직접 쓴 질문이며 정식 검사가 아닙니다. 고칠 때는 scripts/test-career.mjs를 돌립니다.
 */
type Path = 'exam' | 'grad' | 'work'
export type Option = {
  text: string
  /** 일감: 바로 이어지는 직업 */
  jobs?: string[]
  /** 함께 높아지는 직업 흥미 번호(career.ts의 TYPES 순서) */
  type?: number
  path?: Path
  growing?: boolean
}
export type Question = { ask: string; options: Option[] }

const work = (text: string, jobs: string): Option => ({ text, jobs: jobs.split(' ') })
const near = (text: string, type: number): Option => ({ text, type })

const COMMON: Question[] = [
  {
    ask: '직업으로 들어가는 길은 어느 쪽이 나을까요?',
    options: [
      { text: '시험이나 자격을 준비한다', path: 'exam' },
      { text: '대학원이나 긴 수련도 괜찮다', path: 'grad' },
      { text: '작업물과 현장 경험을 쌓는다', path: 'work' },
      { text: '아직 모르겠다' }
    ]
  },
  {
    ask: '일자리 전망을 얼마나 볼까요?',
    options: [{ text: '늘어나는 직업을 먼저 보고 싶다', growing: true }, { text: '전망보다 끌리는 일이 먼저다' }]
  }
]

/** 가운데 두 글자에 따라 먼저 보여 줄 일감. 어느 유형이든 마지막 답으로 일감을 정하지 않을 수 있습니다. */
const WORK: Record<string, Question> = {
  NT: {
    ask: '무엇을 파고들거나 설계하고 싶나요?',
    options: [
      work('컴퓨터, AI, 데이터', 'data airesearch dev secu statis'),
      work('생명과 병, 약', 'biores medsci doctor pharmacist vet kdoctor'),
      work('물질, 에너지, 기계', 'chemist physicist chemeng mateng elec mecheng robot'),
      work('돈과 회사의 방향', 'consult fund actuary cpa mkt'),
      work('법, 정책, 도시와 환경', 'lawyer labor planner envsci enveng architect'),
      work('게임, 앱, 새 제품', 'game ux product dev')
    ]
  },
  NF: {
    ask: '무엇으로 사람에게 다가가고 싶나요?',
    options: [
      work('고민을 듣고 길을 함께 찾기', 'psych counsel social speech'),
      work('글과 말', 'writer editor reporter trans pr'),
      work('그림과 디자인', 'graphic ux anim interior product'),
      work('음악, 연기, 영상', 'composer player actor video pd'),
      work('가르치고 배움을 설계하기', 'midt elemt kinder spect edudesign'),
      work('모임, 조직, 행사', 'hr event pr labor curator')
    ]
  },
  ST: {
    ask: '무엇을 정확하게 다루고 싶나요?',
    options: [
      work('기계, 전기, 로봇', 'mecheng elec robot aeromech electrician'),
      work('건물과 공사 현장', 'civil site architect interior electrician'),
      work('숫자, 세금, 계약', 'cpa tax actuary fund logi'),
      work('컴퓨터 시스템과 보안', 'sysadmin secu dev data'),
      work('병원의 검사와 약', 'mlt rad pharmacist dentist trial'),
      work('사람을 지키는 안전과 질서', 'police fire safety probation indeng')
    ]
  },
  SF: {
    ask: '누구에게 어떤 도움을 주고 싶나요?',
    options: [
      work('아프거나 다친 사람 돌보기', 'nurse pt ot dentist kdoctor caregiver'),
      work('아이와 학생 가르치고 돌보기', 'elemt kinder nursery spect midt'),
      work('맛있는 음식과 건강한 식사', 'chef baker diet foodsci'),
      work('여행객과 손님 맞이하기', 'cabin hotel travel event'),
      work('몸을 가꾸고 즐겁게 하기', 'trainer player actor groomer'),
      work('생활이 힘든 사람과 이용자 돕기', 'social caregiver probation lib counsel')
    ]
  }
}
for (const question of Object.values(WORK)) question.options.push({ text: '이 안에는 없다' })

/** 첫 글자에 따라 묻는 일하는 방식 */
const ENERGY: Record<string, Question> = {
  E: {
    ask: '사람들과 함께 일한다면 어떤 몫을 맡고 싶나요?',
    options: [near('곁에서 가르치거나 돌본다', 3), near('앞에서 설득하고 이끈다', 4), near('함께 볼거리와 이야기를 만든다', 2), near('현장을 같이 뛰며 몸을 움직인다', 0), near('사람들을 만나 묻고 원인을 밝힌다', 1)]
  },
  I: {
    ask: '혼자 깊이 집중한다면 무엇을 하고 싶나요?',
    options: [near('자료를 모아 원인을 파고든다', 1), near('나만의 것을 만든다', 2), near('손으로 고치고 다듬는다', 0), near('기록과 숫자를 빈틈없이 맞춘다', 5), near('한 사람의 이야기를 깊이 듣는다', 3)]
  }
}

/** 마지막 글자에 따라 묻는 보람 */
const PACE: Record<string, Question> = {
  J: {
    ask: '계획대로 끝났을 때 무엇이 가장 뿌듯한가요?',
    options: [near('실수 하나 없이 마친 것', 5), near('목표를 이루고 팀을 이끈 것', 4), near('누군가의 형편이 나아진 것', 3), near('어려운 답을 찾아낸 것', 1)]
  },
  P: {
    ask: '예상 못 한 일이 생기면 무엇이 재미있나요?',
    options: [near('바로 손을 써서 해결하기', 0), near('새로운 생각을 떠올리기', 2), near('왜 그런지 알아내기', 1), near('사람들을 설득해 방향 바꾸기', 4), near('당황한 사람을 안심시키기', 3)]
  }
}

export const questionsFor = (code: string): Question[] => [WORK[code.slice(1, 3)], ENERGY[code[0]], PACE[code[3]], ...COMMON]
export const QUIZ_LENGTH = 3 + COMMON.length

/**
 * 글자마다 조금 더하는 직업 흥미. 마이어스 브릭스 컴퍼니 안내서(SOURCES.bridge)가 함께 나타난다고 적은 짝만 씁니다.
 * 순서는 현실형, 탐구형, 예술형, 사회형, 진취형, 관습형입니다.
 */
const LETTERS: Record<string, number[]> = {
  E: [0, 0, 0, 0.5, 1, 0],
  I: [0.5, 0.5, 0, 0, 0, 0],
  S: [0, 0, 0, 0, 0, 0.5],
  N: [0, 0, 0.5, 0, 0, 0],
  T: [0.5, 0, 0, 0, 0, 0],
  F: [0, 0, 0.5, 1, 0, 0],
  J: [0, 0, 0, 0, 0, 0.5],
  P: [0.5, 0, 0, 0, 0, 0]
}

/** 들어가는 길. career.ts의 how 설명을 기준으로 나눴습니다. */
const PATHS: Record<Path, string[]> = {
  exam: 'nurse doctor dentist kdoctor pharmacist pt ot mlt rad vet caregiver social psych speech diet chef secu elec mecheng chemeng indeng architect civil enveng aeromech electrician chemist statis actuary elemt kinder spect midt lib curator cpa tax lawyer labor fund police fire logi probation nursery counsel sysadmin planner site interior safety foodsci baker trainer'.split(' '),
  grad: 'doctor dentist psych speech data airesearch elec chemeng mateng biores chemist physicist statis curator lawyer midt envsci foodsci medsci trans'.split(' '),
  work: 'groomer chef dev secu consult mkt pr hr fund logi event travel hotel cabin edudesign game robot reporter editor writer trans graphic ux product video anim pd composer player actor interior baker electrician trial'.split(' ')
}
const PATH_TEXT: Record<Path, string> = { exam: '시험이나 자격으로 들어갑니다', grad: '대학원이나 긴 수련으로 이어집니다', work: '작업물과 경험을 봅니다' }
export const pathsOf = (id: string) => (Object.keys(PATHS) as Path[]).filter((path) => PATHS[path].includes(id))

const chosen = (code: string, answers: (number | null)[]) =>
  questionsFor(code).flatMap((question, i) => (answers[i] == null ? [] : [question.options[answers[i]!]]))

/** 글자 네 개의 작은 점수에서 시작해, 답마다 이어지는 흥미에 2점을 더합니다. 그래서 글자보다 답이 크게 작용합니다. */
export function profileOf(code: string, answers: (number | null)[]) {
  const scores = TYPES.map((_, i) => 1 + [...code].reduce((sum, letter) => sum + LETTERS[letter][i], 0))
  for (const option of chosen(code, answers)) if (option.type !== undefined) scores[option.type] += 2
  return scores
}

const isGrowing = (job: Job) => ['up2', 'up1', 'up'].includes(job.outlook ?? '')

export type Match = { job: Job; fit: number; why: string[]; note?: string }

/** 흥미 점수의 모양에 일감, 길, 전망을 더해 순서를 정합니다. 일감을 골랐다면 늘 그 일감이 앞에 옵니다. */
export function recommend(code: string, answers: (number | null)[]): Match[] {
  const options = chosen(code, answers)
  const mine = profileOf(code, answers)
  const wanted = options.find((option) => option.jobs)
  const path = options.find((option) => option.path)?.path
  const growing = options.some((option) => option.growing)
  const answered = [...new Set(options.flatMap((option) => (option.type === undefined ? [] : [option.type])))]
  const lettered = TYPES.map((_, i) => i).filter((i) => !answered.includes(i) && [...code].some((letter) => LETTERS[letter][i] > 0))

  return JOBS.filter((job) => job.score)
    .map((job) => {
      const why: string[] = []
      const high = topTypes(job.score!)
      const names = (list: number[]) => list.filter((i) => high.includes(i)).map((i) => TYPES[i].short).join(', ')
      let fit = similarity(mine, job.score!)
      if (wanted?.jobs!.includes(job.id)) {
        fit += 2.5
        why.push(`고른 일감과 이어집니다: ${wanted.text}`)
      }
      if (names(answered)) why.push(`답에서 고른 흥미가 높은 일입니다: ${names(answered)}`)
      if (names(lettered)) why.push(`${code}와 함께 자주 나타나는 흥미가 높은 일입니다: ${names(lettered)}`)
      const fits = path && pathsOf(job.id).includes(path)
      if (fits) {
        fit += 0.25
        why.push(PATH_TEXT[path])
      }
      // 직업군 방향만 확인한 직업은 반만 더하고, 늘어난다고 적지 않습니다.
      if (growing && isGrowing(job)) {
        fit += 0.2
        why.push(`일자리가 늘어날 전망입니다${job.rate ? ` (${rateText(job.rate)})` : ''}`)
      } else if (growing && job.outlook === 'group') fit += 0.1
      return { job, fit, why, note: path && !fits ? '고른 길과는 다릅니다. 들어가는 길을 확인하세요' : undefined }
    })
    .sort((a, b) => b.fit - a.fit)
}
