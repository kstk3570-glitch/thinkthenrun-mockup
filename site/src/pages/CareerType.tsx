import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CareerHeader from '../components/CareerHeader'
import { JobCard, PickBar, SourceLinks } from '../components/CareerJobs'
import CareerQuiz from '../components/CareerQuiz'
import PageMeta from '../components/PageMeta'
import { actionButton, bandTitle, body, field, itemTitle, pageMain, plainButton, textLink, wrap } from '../components/ui'
import { JOBS, QUESTIONS, TYPES, jobById, jobsFor, topTypes } from '../lib/career'
import { MAX_JOBS, setMine, setQuiz, toggleJob, usePicks } from '../lib/careerPicks'
import { QUIZ_LENGTH } from '../lib/careerQuiz'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '성격유형과 직업 선택 | ThinkThenRun'
const DESCRIPTION = '내 성격유형을 고르고 질문 다섯 개에 답하면 맞는 직업을 추천합니다. 답은 저장하지 않습니다.'
const ANSWERS = ['아니다', '보통', '그렇다']

const STEPS: [string, string][] = [
  ['끌리는 일을 적습니다', '직업 이름보다 하고 싶은 동작을 적으세요. 고친다, 설명한다, 그린다처럼요.'],
  ['할 수 있는 일과 겹쳐 봅니다', '흥미와 실력은 다릅니다. 성적, 과제, 칭찬받은 일에서 이미 잘하는 것을 찾으세요.'],
  ['포기할 수 없는 조건을 정합니다', '근무 시간, 지역, 수입, 공부 기간 가운데 두 가지만 고르세요.'],
  ['작게 겪어 봅니다', '하루 체험, 온라인 강의 한 과목, 현직자와의 대화가 검색 열 번보다 낫습니다.'],
  ['비교하고 다시 봅니다', '후보를 점수로 견주고, 겪어 본 뒤 점수를 고치세요. 반년에 한 번이면 충분합니다.']
]

const CRITERIA = ['하고 싶은 마음', '지금 잘하는 정도', '원하는 생활과 맞는 정도', '앞으로의 전망', '들어가는 길이 감당되는 정도']

function ScoreTable() {
  const { jobs } = usePicks()
  const [scores, setScores] = useState<Record<string, number[]>>({})
  const [heavy, setHeavy] = useState(0)
  const of = (id: string) => scores[id] ?? CRITERIA.map(() => 3)
  const total = (id: string) => of(id).reduce((sum, value, i) => sum + value * (i === heavy ? 2 : 1), 0)
  const best = Math.max(...jobs.map(total))
  const winners = jobs.filter((id) => total(id) === best)

  return (
    <section id="score" aria-labelledby="score-title" className="scroll-mt-14 bg-fog">
      <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <div className="flex flex-col gap-4">
          <h2 id="score-title" className={bandTitle}>후보 직업 점수표</h2>
          <p className={`${body} max-w-[42em]`}>
            직업을 {MAX_JOBS}개까지 넣고 1점부터 5점까지 매겨 보세요. 가장 중요한 기준 하나는 두 배로 셉니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-[760px]">
          <label className="font-bold">
            직업 더하기
            <select value="" disabled={jobs.length >= MAX_JOBS} onChange={(event) => toggleJob(event.target.value)} className={field}>
              <option value="">{jobs.length >= MAX_JOBS ? '세 개를 모두 골랐습니다' : '골라 주세요'}</option>
              {JOBS.filter((item) => !jobs.includes(item.id))
                .sort((a, b) => a.name.localeCompare(b.name, 'ko'))
                .map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label className="font-bold">
            가장 중요한 기준
            <select value={heavy} onChange={(event) => setHeavy(Number(event.target.value))} className={field}>
              {CRITERIA.map((name, i) => <option key={name} value={i}>{name}</option>)}
            </select>
          </label>
        </div>
        {jobs.length > 0 ? (
          <>
            <ul className={`grid gap-x-10 gap-y-10 ${jobs.length > 1 ? 'lg:grid-cols-3' : 'lg:max-w-[440px]'}`}>
              {jobs.map((id) => {
                const job = jobById(id)!
                return (
                  <li key={id} className="flex flex-col gap-4 border-t-2 border-night pt-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className={itemTitle}>{job.name}</h3>
                      <button type="button" onClick={() => toggleJob(id)} aria-label={`${job.name} 빼기`} className="min-h-11 shrink-0 border-2 border-night px-4 text-[15px] font-bold hover:bg-night hover:text-white">
                        빼기
                      </button>
                    </div>
                    {CRITERIA.map((name, i) => (
                      <label key={name} className="grid grid-cols-[minmax(0,1fr)_44px] items-center gap-x-4 text-[17px]">
                        <span className={i === heavy ? 'font-extrabold' : ''}>{name}{i === heavy ? ' (두 배)' : ''}</span>
                        <span className="text-right font-bold tabular-nums">{of(id)[i]}점</span>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          value={of(id)[i]}
                          aria-label={`${job.name}, ${name}`}
                          onChange={(event) => setScores({ ...scores, [id]: of(id).map((value, k) => (k === i ? Number(event.target.value) : value)) })}
                          className="col-span-2 h-11 w-full min-w-0 cursor-grab accent-magenta"
                        />
                      </label>
                    ))}
                    <p className="text-[clamp(26px,3.4vw,44px)] font-extrabold leading-[1.2] tabular-nums">{total(id)}점 <span className="text-[17px] font-bold">/ 30점</span></p>
                  </li>
                )
              })}
            </ul>
            <p aria-live="polite" className="text-[clamp(19px,1.8vw,24px)] font-bold leading-[1.55]">
              {jobs.length < 2
                ? '하나 더 넣으면 비교할 수 있습니다.'
                : winners.length > 1
                  ? '점수가 같은 후보가 있습니다. 먼저 겪어 볼 수 있는 쪽부터 해 보세요.'
                  : `지금은 ${jobById(winners[0])!.name} 쪽이 앞섭니다. 점수가 마음과 다르다면, 그 마음이 중요한 기준입니다.`}
            </p>
          </>
        ) : (
          <p className={body}>아직 고른 직업이 없습니다. 위에서 고르거나 <Link to="/career/jobs" className="font-bold underline underline-offset-4">진로와 직업</Link>에서 담아 오세요.</p>
        )}
      </div>
    </section>
  )
}

export default function CareerType() {
  const { mine, quiz } = usePicks()
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null))
  const resultRef = useRef<HTMLElement>(null)
  const { hash } = useLocation()
  const done = answers.filter((value) => value !== null).length
  const top = mine ? topTypes(mine) : []
  const jobs = useMemo(() => (mine ? jobsFor(mine).slice(0, 8) : []), [mine])

  useEffect(() => {
    if (hash !== '#score') return
    // 화면을 옮길 때 맨 위로 올리는 동작 뒤에 내려갑니다.
    const frame = requestAnimationFrame(() => document.getElementById('score')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash])

  const show = (scores: number[]) => {
    setMine(scores)
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }
  const finish = () => show(TYPES.map((_, type) => QUESTIONS.reduce((sum, [kind], i) => sum + (kind === type ? answers[i] ?? 0 : 0), 0)))
  /** 유형을 고르면 그 유형의 질문을 처음부터 묻습니다. 문장 18개의 점수가 있으면 이어서 씁니다. */
  const pickType = (type: number, base: number[] | null) => {
    setQuiz({ type, base, answers: Array(QUIZ_LENGTH).fill(null) }, base)
    requestAnimationFrame(() => document.getElementById('quiz')?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun 성격유형과 직업 선택"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/career/type', TITLE, DESCRIPTION), organization] }}
      />
      <CareerHeader index={2}>내 성격유형을 고르고 질문 다섯 개에 답해 보세요. 맞는 직업과 그 까닭을 알려 드립니다.</CareerHeader>

      <section aria-labelledby="types-title">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(48px,6vw,88px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="types-title" className={bandTitle}>내 성격유형을 고르세요</h2>
            <p className={`${body} max-w-[44em]`}>
              가장 나와 가까운 것 하나를 누르면 그 유형에 맞춘 질문이 나옵니다. 심리학자 홀랜드가 직업 흥미를 나눈 여섯 유형입니다.{' '}
              <a href="#ask" className="font-bold underline underline-offset-4 hover:text-magenta-deep">잘 모르겠다면 문장 18개로 알아보세요.</a>
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {TYPES.map((type, i) => (
              <li key={type.name}>
                <button
                  type="button"
                  aria-pressed={quiz?.type === i}
                  onClick={() => pickType(i, quiz ? quiz.base : mine)}
                  className="group flex h-full w-full items-stretch gap-4 border-2 border-night text-left hover:bg-fog aria-pressed:bg-night aria-pressed:text-white"
                >
                  <span aria-hidden="true" className="w-4 shrink-0 border-r-2 border-night" style={{ background: type.color }} />
                  <span className="flex flex-col gap-1 py-4 pr-4">
                    <span className="text-[21px] font-extrabold">{type.name} <span className="text-[17px] font-bold">{type.short}</span></span>
                    <span className="text-[17px] leading-[1.6]">{type.about}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {quiz && <CareerQuiz key={quiz.type} quiz={quiz} />}

      <section id="ask" aria-labelledby="ask-title" className="scroll-mt-14 bg-[#4CC3F5]">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="ask-title" className={bandTitle}>내 유형을 모르겠다면</h2>
            <p className={`${body} max-w-[44em]`}>
              문장 18개에 답하면 가까운 유형을 알려 드립니다. 잘하는지보다 하고 싶은지를 떠올리며 답하세요. 답은 이 화면에서만 쓰고 저장하거나 보내지 않습니다.
            </p>
          </div>
          <ol className="grid gap-x-12 border-b-2 border-night lg:grid-cols-2">
            {QUESTIONS.map(([, text], i) => (
              <li key={text} className="border-t-2 border-night py-4">
                <fieldset className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <legend className="float-left max-w-full flex-[1_1_240px] text-[18px] font-bold leading-[1.5]">{i + 1}. {text}</legend>
                  <div className="flex">
                    {ANSWERS.map((label, value) => (
                      <label
                        key={label}
                        className={`-ml-0.5 inline-flex min-h-11 min-w-[68px] cursor-pointer items-center justify-center border-2 border-night px-2 text-[15px] font-bold first:ml-0 has-[:focus-visible]:outline has-[:focus-visible]:outline-4 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-magenta-deep ${
                          answers[i] === value ? 'bg-night text-white' : 'bg-white hover:bg-fog'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q${i}`}
                          checked={answers[i] === value}
                          onChange={() => setAnswers(answers.map((old, k) => (k === i ? value : old)))}
                          className="sr-only"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              disabled={done < QUESTIONS.length}
              onClick={finish}
              className="min-h-[52px] bg-night px-[26px] text-[17px] font-bold text-white enabled:hover:bg-[#30333D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              내 유형 보기
            </button>
            <p aria-live="polite" className="font-bold">{done < QUESTIONS.length ? `${QUESTIONS.length}개 중 ${done}개 답했습니다` : '모두 답했습니다'}</p>
            {done > 0 && (
              <button type="button" onClick={() => { setAnswers(QUESTIONS.map(() => null)); setMine(null) }} className={textLink}>답 지우기</button>
            )}
          </div>
        </div>
      </section>

      {mine && !quiz && (
        <section ref={resultRef} aria-labelledby="result-title" className="scroll-mt-14">
          <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
            {top.length ? (
              <>
                <h2 id="result-title" className={bandTitle}>
                  {mine[top[0]] === mine[top[1]]
                      ? `${TYPES[top[0]].name}과 ${TYPES[top[1]].name}이 함께 높습니다`
                      : `${TYPES[top[0]].name}이 가장 높고, 다음은 ${TYPES[top[1]].name}입니다`}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {top.map((i) => (
                    <button key={i} type="button" onClick={() => pickType(i, mine)} className={actionButton}>{TYPES[i].name} 질문 {QUIZ_LENGTH}개에 이어서 답하기</button>
                  ))}
                </div>
                <dl className="grid gap-3 lg:max-w-[760px]">
                  {TYPES.map((type, i) => (
                    <div key={type.name} className="grid grid-cols-[72px_minmax(0,1fr)_48px] items-center gap-4">
                      <dt className="font-bold">{type.name}</dt>
                      <dd className="h-7 border-2 border-night bg-white">
                        <span className="block h-full" style={{ width: `${(mine[i] / 6) * 100}%`, background: type.color, boxShadow: mine[i] ? 'inset -2px 0 #15161C' : undefined }} />
                      </dd>
                      <dd className="text-right font-bold tabular-nums">{mine[i]}/6</dd>
                    </div>
                  ))}
                </dl>
                <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
                  {(mine.filter((value) => value > 0).length === 1 ? top.slice(0, 1) : top).map((i) => (
                    <div key={i} className="flex flex-col gap-3 border-t-2 border-night pt-5">
                      <h3 className={itemTitle}>{TYPES[i].name}에게 맞는 전략</h3>
                      <p className="text-[19px] font-bold leading-[1.5]">{TYPES[i].strength}</p>
                      <p className={body}>{TYPES[i].plan}</p>
                      <p className={body}><strong>조심할 것</strong> {TYPES[i].watch}</p>
                    </div>
                  ))}
                </div>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.25] tracking-[-0.02em]">점수 모양이 가장 닮은 직업 여덟 개</h3>
                <ul className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
                  {jobs.map(({ item }) => <JobCard key={item.id} job={item} />)}
                </ul>
              </>
            ) : (
              <>
                <h2 id="result-title" className={bandTitle}>여섯 유형이 모두 같은 점수입니다</h2>
                <p className={`${body} max-w-[40em]`}>한쪽으로 기울지 않아 직업을 고를 수 없습니다. 답을 조금 더 분명하게 바꾸거나, 위에서 유형 하나를 직접 골라 보세요.</p>
              </>
            )}
          </div>
        </section>
      )}

      <section aria-labelledby="mbti-title" className="bg-night text-white">
        <div className={`${wrap} flex flex-col gap-8 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="mbti-title" className={bandTitle}>유형은 시작점이지 답이 아닙니다</h2>
          <div className={`${body} grid gap-x-14 gap-y-6 text-[#D5D8E2] lg:grid-cols-2`}>
            <p>
              <strong className="text-white">MBTI로 직업을 정하지 않는 까닭</strong>
              <br />
              MBTI는 나를 이해하는 데 쓰는 검사입니다. 만든 쪽도 능력이나 실력을 재지 않으며 채용에 쓰지 말라고 안내합니다. 그래서 이 화면은 직업 흥미를 나누려고
              만든 여섯 유형을 씁니다.
            </p>
            <p>
              <strong className="text-white">흥미가 맞아도 만족은 따로입니다</strong>
              <br />
              연구 105편을 모은 분석에서 흥미가 맞으면 만족도가 올라가지만 그 차이는 생각보다 작았습니다. 상사, 동료, 급여 같은 조건도 함께 보세요.
            </p>
            <p>
              <strong className="text-white">이 화면은 정식 검사가 아닙니다</strong>
              <br />
              문장은 이 사이트에서 직접 썼고 정확도를 검증하지 않았습니다. 정식 검사는 커리어넷의 직업흥미검사나 고용24의 직업선호도검사를 이용하세요.
            </p>
            <p>
              <strong className="text-white">직업 점수는 미국 자료입니다</strong>
              <br />
              한국에서 하는 일과 조금 다를 수 있습니다. 한의사와 세무사처럼 꼭 맞는 직업이 없으면 가장 가까운 직업의 점수를 썼습니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-7">
            <a href="https://www.career.go.kr" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-[#FF8CC0]">커리어넷 열기</a>
            <a href="https://www.work24.go.kr" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-[#FF8CC0]">고용24 열기</a>
          </div>
          <SourceLinks tone="light" ids={['onet', 'mbti', 'fit']} />
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="steps-title" className={bandTitle}>나에게 맞는 직업을 고르는 순서</h2>
          <ol className="border-b-2 border-night">
            {STEPS.map(([name, text], i) => (
              <li key={name} className="grid gap-x-10 gap-y-1 border-t-2 border-night py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-baseline">
                <h3 className={itemTitle}>{i + 1}. {name}</h3>
                <p className="text-[18px] leading-[1.65]">{text}</p>
              </li>
            ))}
          </ol>
          <a href="#score" className={`${plainButton} self-start bg-white`}>점수표로 비교하기</a>
        </div>
      </section>

      <ScoreTable />
      <PickBar />
    </main>
  )
}
