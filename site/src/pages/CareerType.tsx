import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CareerHeader from '../components/CareerHeader'
import { PickBar, SourceLinks } from '../components/CareerJobs'
import CareerQuiz from '../components/CareerQuiz'
import PageMeta from '../components/PageMeta'
import { actionButton, bandTitle, body, field, itemTitle, pageMain, plainButton, textLink, wrap } from '../components/ui'
import { JOBS, jobById } from '../lib/career'
import { MAX_JOBS, setQuiz, toggleJob, usePicks } from '../lib/careerPicks'
import { QUIZ_LENGTH } from '../lib/careerQuiz'
import { AXES, FINDER, GROUPS, findType, sixteenOf } from '../lib/sixteen'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '성격유형과 직업 선택 | ThinkThenRun'
const DESCRIPTION = '16유형 가운데 내 유형을 고르고 질문 다섯 개에 답하면 맞는 직업을 추천합니다. 답은 저장하지 않습니다.'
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

/** 유형을 모르는 사람이 두 문장 가운데 하나씩 골라 찾습니다. */
function Finder({ onPick }: { onPick: (code: string) => void }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => FINDER.map(() => null))
  const done = answers.filter((value) => value !== null).length
  const found = done === FINDER.length ? findType(answers as number[]) : null

  return (
    <section id="find" aria-labelledby="find-title" className="scroll-mt-14 bg-[#4CC3F5]">
      <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <div className="flex flex-col gap-4">
          <h2 id="find-title" className={bandTitle}>내 유형을 모르겠다면</h2>
          <p className={`${body} max-w-[44em]`}>
            둘 가운데 평소의 나와 가까운 쪽을 고르세요. 열두 번 고르면 가까운 유형이 나옵니다. 답은 저장하거나 보내지 않습니다.
          </p>
        </div>
        <ol className="grid gap-x-12 gap-y-7 lg:grid-cols-2">
          {FINDER.map(([, front, back], i) => (
            <li key={front}>
              <fieldset>
                <legend className="mb-2 font-bold tabular-nums">{i + 1} / {FINDER.length}</legend>
                <div className="grid sm:grid-cols-2">
                  {[front, back].map((text, value) => (
                    <label
                      key={text}
                      className={`flex min-h-[64px] cursor-pointer items-center border-2 border-night px-4 py-3 text-[17px] font-bold leading-[1.45] has-[:focus-visible]:outline has-[:focus-visible]:outline-4 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-magenta-deep ${
                        value ? '-mt-0.5 sm:-ml-0.5 sm:mt-0' : ''
                      } ${answers[i] === value ? 'bg-night text-white' : 'bg-white hover:bg-fog'}`}
                    >
                      <input
                        type="radio"
                        name={`find${i}`}
                        checked={answers[i] === value}
                        onChange={() => setAnswers(answers.map((old, k) => (k === i ? value : old)))}
                        className="sr-only"
                      />
                      {text}
                    </label>
                  ))}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
        <div aria-live="polite" className="flex flex-col items-start gap-4 border-t-2 border-night pt-6">
          {found ? (
            <>
              <h3 className={bandTitle}>{found.code}에 가깝습니다</h3>
              <p className="text-[19px] font-bold leading-[1.5]">{sixteenOf(found.code).name}입니다. {sixteenOf(found.code).about}</p>
              {found.close.length > 0 && (
                <p className={body}>한 문장 차이로 갈린 글자가 있습니다: {found.close.map((axis) => `${AXES[axis][0]}와 ${AXES[axis][2]}`).join(', ')}. 다른 쪽이 더 나 같다면 위에서 그 유형을 고르세요.</p>
              )}
              <button type="button" onClick={() => onPick(found.code)} className={actionButton}>{found.code} 질문에 답하기</button>
            </>
          ) : (
            <p className="text-[19px] font-bold">{FINDER.length}개 중 {done}개 골랐습니다</p>
          )}
          {done > 0 && <button type="button" onClick={() => setAnswers(FINDER.map(() => null))} className={textLink}>답 지우기</button>}
        </div>
      </div>
    </section>
  )
}

export default function CareerType() {
  const { quiz } = usePicks()
  const { hash } = useLocation()

  useEffect(() => {
    if (hash !== '#score') return
    // 화면을 옮길 때 맨 위로 올리는 동작 뒤에 내려갑니다.
    const frame = requestAnimationFrame(() => document.getElementById('score')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash])

  /** 유형을 고르면 그 유형의 질문을 처음부터 묻습니다. */
  const pickType = (code: string) => {
    setQuiz({ code, answers: Array(QUIZ_LENGTH).fill(null) })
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
      <CareerHeader index={2}>16유형 가운데 나를 고르고 질문 다섯 개에 답해 보세요. 맞는 직업과 그 까닭을 알려 드립니다.</CareerHeader>

      <section aria-labelledby="types-title">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(48px,6vw,88px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="types-title" className={bandTitle}>내 성격유형을 고르세요</h2>
            <p className={`${body} max-w-[44em]`}>
              네 글자를 누르면 그 유형에 맞춘 질문이 나옵니다.{' '}
              <a href="#find" className="font-bold underline underline-offset-4 hover:text-magenta-deep">내 유형을 모르면 문장 열두 쌍으로 찾아보세요.</a>
            </p>
          </div>
          <div className="flex flex-col gap-8">
            {GROUPS.map((group) => (
              <div key={group.pair} className="flex flex-col gap-3">
                <h3 className="text-[19px] font-extrabold">{group.name}</h3>
                <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
                  {group.types.map((item) => (
                    <li key={item.code}>
                      <button
                        type="button"
                        aria-pressed={quiz?.code === item.code}
                        onClick={() => pickType(item.code)}
                        style={quiz?.code === item.code ? undefined : { background: group.color }}
                        className="flex h-full min-h-[112px] w-full flex-col justify-between gap-3 border-2 border-night p-3 text-left hover:underline aria-pressed:bg-night aria-pressed:text-white sm:p-4"
                      >
                        <span className="text-[clamp(28px,3vw,40px)] font-extrabold leading-none tracking-[-0.02em]">{item.code}</span>
                        <span className="text-[16px] font-bold leading-[1.4]">{item.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <dl className={`${body} grid gap-x-10 gap-y-1 sm:grid-cols-2`}>
            {AXES.map(([front, frontText, back, backText]) => (
              <div key={front} className="flex gap-3">
                <dt className="w-12 shrink-0 font-extrabold">{front}, {back}</dt>
                <dd>{frontText}, {backText}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {quiz && <CareerQuiz key={quiz.code} quiz={quiz} />}
      <Finder onPick={pickType} />

      <section aria-labelledby="mbti-title" className="bg-night text-white">
        <div className={`${wrap} flex flex-col gap-8 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="mbti-title" className={bandTitle}>유형은 시작점이지 답이 아닙니다</h2>
          <div className={`${body} grid gap-x-14 gap-y-6 text-[#D5D8E2] lg:grid-cols-2`}>
            <p>
              <strong className="text-white">공식 MBTI 검사가 아닙니다</strong>
              <br />
              MBTI는 마이어스 브릭스 재단의 상표이고, 이 화면은 그 재단과 관계가 없습니다. 유형 설명과 문장은 이 사이트에서 직접 썼고 정확도를 검증하지 않았습니다.
            </p>
            <p>
              <strong className="text-white">네 글자만으로 직업을 정하지 않습니다</strong>
              <br />
              MBTI를 만든 쪽도 능력이나 실력을 재지 않으며 채용에 쓰지 말라고 안내합니다. 그래서 추천은 네 글자보다 질문 다섯 개의 답을 훨씬 크게 봅니다.
            </p>
            <p>
              <strong className="text-white">유형과 직업은 이렇게 이었습니다</strong>
              <br />
              MBTI 회사의 안내서가 함께 나타난다고 적은 유형과 직업 흥미의 짝을 조금만 더했습니다. 직업의 흥미 점수는 미국 O*NET 자료라 한국의 일과 조금 다를 수 있고, 꼭
              맞는 직업이 없으면 가장 가까운 직업의 점수를 썼습니다.
            </p>
            <p>
              <strong className="text-white">흥미가 맞아도 만족은 따로입니다</strong>
              <br />
              연구 105편을 모은 분석에서 흥미가 맞으면 만족도가 올라가지만 그 차이는 생각보다 작았습니다. 상사, 동료, 급여도 함께 보세요. 정식 검사는 커리어넷이나
              고용24에서 받을 수 있습니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-7">
            <a href="https://www.career.go.kr" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-[#FF8CC0]">커리어넷 열기</a>
            <a href="https://www.work24.go.kr" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-[#FF8CC0]">고용24 열기</a>
          </div>
          <SourceLinks tone="light" ids={['mbti', 'trademark', 'bridge', 'onet', 'fit']} />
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
