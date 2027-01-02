import { JOBS, TYPES, rateText, similarity, type Job } from './career'

/**
 * 유형을 먼저 고른 사람에게 묻는 질문입니다. 유형마다 세 개가 다르고 두 개는 같습니다.
 * 이 사이트에서 직접 쓴 질문이며 정식 검사가 아닙니다. 고칠 때는 scripts/test-career.mjs를 돌립니다.
 */
type Path = 'exam' | 'grad' | 'work'
export type Option = {
  text: string
  /** 일감: 바로 이어지는 직업 */
  jobs?: string[]
  /** 함께 높아지는 유형 번호 */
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

/** 순서는 TYPES와 같습니다. */
const OWN: Question[][] = [
  [
    {
      ask: '직접 만진다면 무엇이 좋을까요?',
      options: [
        work('기계, 로봇, 전자 제품', 'mecheng robot aeromech elec'),
        work('건물, 공간, 전기 설비', 'electrician civil site architect interior'),
        work('사람의 몸이나 동물', 'pt dentist rad mlt vet groomer trainer caregiver'),
        work('음식과 재료', 'chef baker foodsci chemeng mateng'),
        work('위급하거나 위험한 현장', 'fire police safety')
      ]
    },
    {
      ask: '일하는 동안 무엇을 함께 하고 싶나요?',
      options: [near('왜 고장 났는지 원리를 파고든다', 1), near('모양과 쓰임을 새로 생각해 낸다', 2), near('사람을 직접 돕는다', 3), near('정해진 기준대로 점검한다', 5)]
    },
    {
      ask: '하루가 끝났을 때 가장 뿌듯한 순간은요?',
      options: [near('어려운 문제의 원인을 찾았을 때', 1), near('도움받은 사람이 고맙다고 할 때', 3), near('사람들을 이끌어 일을 끝냈을 때', 4), near('실수 없이 마쳤을 때', 5)]
    }
  ],
  [
    {
      ask: '무엇을 파고들고 싶나요?',
      options: [
        work('컴퓨터, AI, 데이터', 'data airesearch dev secu statis'),
        work('생명과 병, 약', 'biores medsci doctor pharmacist trial vet kdoctor mlt'),
        work('물질, 에너지, 기계', 'chemist physicist chemeng mateng elec mecheng robot foodsci'),
        work('사람의 마음과 사회', 'psych consult mkt ux reporter speech'),
        work('환경과 안전, 도시', 'envsci enveng safety planner')
      ]
    },
    {
      ask: '알아낸 것을 어떻게 쓰고 싶나요?',
      options: [near('직접 만들어 시험해 본다', 0), near('새로운 표현이나 화면으로 보여 준다', 2), near('사람을 낫게 하거나 가르친다', 3), near('회사의 결정을 바꾼다', 4)]
    },
    {
      ask: '어떤 방식으로 일할 때 집중이 잘 되나요?',
      options: [near('실험실이나 현장에서 손을 움직인다', 0), near('사람을 만나 묻고 듣는다', 3), near('내 생각을 발표하고 설득한다', 4), near('자료를 빠짐없이 정리한다', 5)]
    }
  ],
  [
    {
      ask: '무엇을 만들 때 시간이 빨리 가나요?',
      options: [
        work('그림, 디자인, 공간', 'graphic ux product anim interior'),
        work('글과 말', 'writer editor reporter pr trans'),
        work('음악과 연기', 'composer player actor'),
        work('영상과 게임', 'video pd game anim'),
        work('아이들과 함께하는 놀이와 수업', 'elemt kinder nursery')
      ]
    },
    {
      ask: '작업할 때 무엇을 더하고 싶나요?',
      options: [near('손으로 만지고 몸을 쓰는 일', 0), near('자료를 조사하고 이유를 찾는 일', 1), near('사람들과 어울려 돕는 일', 3), near('팀을 모아 이끄는 일', 4)]
    },
    {
      ask: '어떤 말을 들으면 가장 기쁠까요?',
      options: [near('"생각이 깊다"', 1), near('"덕분에 힘이 났다"', 3), near('"사람들이 많이 찾는다"', 4), near('"끝까지 꼼꼼하다"', 5)]
    }
  ],
  [
    {
      ask: '누구를 돕고 싶나요?',
      options: [
        work('아프거나 다친 사람', 'nurse doctor kdoctor pt ot speech pharmacist dentist'),
        work('아이와 학생', 'elemt kinder midt spect nursery edudesign'),
        work('마음이나 생활이 힘든 사람', 'psych counsel social caregiver probation'),
        work('여행객, 손님, 이용자', 'cabin hotel travel event lib'),
        work('건강하게 먹고 움직이려는 사람', 'trainer diet pt')
      ]
    },
    {
      ask: '도울 때 어떤 방법이 편한가요?',
      options: [near('몸을 움직여 곁에서 돕는다', 0), near('검사하고 원인을 찾는다', 1), near('그림, 놀이, 이야기를 쓴다', 2), near('제도와 서류를 챙긴다', 5)]
    },
    {
      ask: '어떤 역할이 가장 나다운가요?',
      options: [near('믿을 만한 전문가', 1), near('새로운 방법을 떠올리는 사람', 2), near('앞에서 이끄는 사람', 4), near('빠짐없이 챙기는 사람', 5)]
    }
  ],
  [
    {
      ask: '무엇을 움직여 보고 싶나요?',
      options: [
        work('돈과 투자, 회사의 방향', 'fund cpa tax consult'),
        work('법과 제도, 사람 사이의 문제', 'lawyer labor hr police'),
        work('사람들의 관심과 콘텐츠', 'mkt pr pd edudesign writer'),
        work('손님, 여행, 음식, 행사', 'event travel hotel chef'),
        work('공사 현장, 도시, 물류', 'site logi planner')
      ]
    },
    {
      ask: '사람을 설득할 때 무엇을 쓰나요?',
      options: [near('숫자와 분석', 1), near('이야기와 이미지', 2), near('상대의 마음을 듣는 일', 3), near('규정과 정확한 기록', 5)]
    },
    {
      ask: '팀에서 어떤 일을 맡고 싶나요?',
      options: [near('현장을 직접 뛰는 일', 0), near('새로운 아이디어를 내는 일', 2), near('팀원을 챙기고 기르는 일', 3), near('일정과 예산을 맞추는 일', 5)]
    }
  ],
  [
    {
      ask: '무엇을 정확하게 맞추고 싶나요?',
      options: [
        work('숫자, 세금, 보험', 'cpa tax actuary statis fund'),
        work('컴퓨터 시스템과 데이터', 'sysadmin secu data dev'),
        work('책, 문서, 기록', 'lib curator editor trans'),
        work('사람을 위한 규칙과 제도', 'hr labor lawyer probation social'),
        work('공장과 현장의 안전, 품질', 'safety indeng logi site aeromech electrician'),
        work('병원의 검사와 약', 'nurse rad mlt pharmacist trial')
      ]
    },
    {
      ask: '정리하는 일에 무엇을 더하면 재미있을까요?',
      options: [near('기계나 장비를 직접 다룬다', 0), near('자료에서 이유를 찾아낸다', 1), near('사람을 만나 돕는다', 3), near('결정하고 협상한다', 4)]
    },
    {
      ask: '어떤 자리에서 힘이 나나요?',
      options: [near('조용히 깊게 생각하는 자리', 1), near('보기 좋게 다듬는 자리', 2), near('누군가의 질문에 답해 주는 자리', 3), near('목표를 정하고 이끄는 자리', 4)]
    }
  ]
]

export const questionsFor = (type: number): Question[] => [...OWN[type], ...COMMON]
export const QUIZ_LENGTH = OWN[0].length + COMMON.length

/** 들어가는 길. career.ts의 how 설명을 기준으로 나눴습니다. */
const PATHS: Record<Path, string[]> = {
  exam: 'nurse doctor dentist kdoctor pharmacist pt ot mlt rad vet caregiver social psych speech diet chef secu elec mecheng chemeng indeng architect civil enveng aeromech electrician chemist statis actuary elemt kinder spect midt lib curator cpa tax lawyer labor fund police fire logi probation nursery counsel sysadmin planner site interior safety foodsci baker trainer'.split(' '),
  grad: 'doctor dentist psych speech data airesearch elec chemeng mateng biores chemist physicist statis curator lawyer midt envsci foodsci medsci trans'.split(' '),
  work: 'groomer chef dev secu consult mkt pr hr fund logi event travel hotel cabin edudesign game robot reporter editor writer trans graphic ux product video anim pd composer player actor interior baker electrician trial'.split(' ')
}
const PATH_TEXT: Record<Path, string> = { exam: '시험이나 자격으로 들어갑니다', grad: '대학원이나 긴 수련으로 이어집니다', work: '작업물과 경험을 봅니다' }
export const pathsOf = (id: string) => (Object.keys(PATHS) as Path[]).filter((path) => PATHS[path].includes(id))

const chosen = (type: number, answers: (number | null)[]) =>
  questionsFor(type).flatMap((question, i) => (answers[i] == null ? [] : [question.options[answers[i]!]]))

/** 고른 유형은 6점, 답마다 이어지는 유형에 2.5점을 더합니다. 문장 18개 점수가 있으면 거기서 시작합니다. */
export function profileOf(type: number, answers: (number | null)[], base: number[] | null) {
  const scores = base ? [...base] : TYPES.map(() => 0)
  scores[type] = 6
  for (const option of chosen(type, answers)) if (option.type !== undefined) scores[option.type] = Math.min(6, scores[option.type] + 2.5)
  return scores
}

const isGrowing = (job: Job) => ['up2', 'up1', 'up'].includes(job.outlook ?? '')
/** 그 직업에서 이 유형이 몇 번째로 높은지(0부터) */
export const rankOf = (job: Job, type: number) => job.score!.filter((value) => value > job.score![type]).length

export type Match = { job: Job; fit: number; why: string[]; note?: string }

/** 유형이 세 번째 안에 드는 직업만 놓고, 점수 모양에 일감, 길, 전망을 더해 순서를 정합니다. */
export function recommend(type: number, answers: (number | null)[], base: number[] | null = null): Match[] {
  const options = chosen(type, answers)
  const mine = profileOf(type, answers, base)
  const wanted = options.find((option) => option.jobs)
  const path = options.find((option) => option.path)?.path
  const growing = options.some((option) => option.growing)
  const second = [...new Set(options.flatMap((option) => (option.type === undefined ? [] : [option.type])))]

  return JOBS.filter((job) => job.score && rankOf(job, type) < 3)
    .map((job) => {
      const why: string[] = []
      let fit = similarity(mine, job.score!)
      if (wanted?.jobs!.includes(job.id)) {
        fit += 2.5
        why.push(`고른 일감과 이어집니다: ${wanted.text}`)
      }
      const also = second.filter((i) => rankOf(job, i) < 3).map((i) => TYPES[i].name)
      why.push(also.length ? `${TYPES[type].name}과 ${also.join(', ')} 점수가 함께 높은 일입니다` : `${TYPES[type].name} 점수가 높은 일입니다`)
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
