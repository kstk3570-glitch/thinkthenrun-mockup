import { useEffect, useRef, useState } from 'react'
import { TYPES } from '../lib/career'
import { setMine, setQuiz, type Quiz } from '../lib/careerPicks'
import { profileOf, questionsFor, recommend } from '../lib/careerQuiz'
import { JobCard } from './CareerJobs'
import { bandTitle, body, itemTitle, labTitle, textLink, wrap } from './ui'

/** 고른 유형에 맞춘 질문을 하나씩 묻고, 다 답하면 직업을 추천합니다. */
export default function CareerQuiz({ quiz }: { quiz: Quiz }) {
  const { type, answers, base } = quiz
  const questions = questionsFor(type)
  const done = answers.every((value) => value !== null)
  const [at, setAt] = useState(() => Math.max(0, answers.indexOf(null)))
  const [editing, setEditing] = useState(false)
  const askRef = useRef<HTMLHeadingElement>(null)
  const resultRef = useRef<HTMLElement>(null)
  const moved = useRef(false)
  const asking = !done || editing
  const info = TYPES[type]

  // 누른 단추가 사라지므로 다음 질문이나 결과로 초점을 옮깁니다.
  useEffect(() => {
    if (!moved.current) return
    if (asking) askRef.current?.focus({ preventScroll: true })
    else {
      resultRef.current?.focus({ preventScroll: true })
      resultRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    }
  }, [at, asking])

  const answer = (option: number) => {
    const next = answers.map((old, i) => (i === at ? option : old))
    const left = next.indexOf(null)
    moved.current = true
    setEditing(false)
    setQuiz({ ...quiz, answers: next }, left < 0 ? profileOf(type, next, base) : base)
    if (left >= 0) setAt(left)
  }
  const open = (i: number) => {
    moved.current = true
    setAt(i)
    setEditing(done)
    document.getElementById('quiz')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  const matches = done ? recommend(type, answers, base).slice(0, 5) : []

  return (
    <>
      <section id="quiz" aria-labelledby="quiz-title" className="scroll-mt-14 bg-[#FF8CC0]">
        <div className={`${wrap} flex flex-col gap-8 py-[clamp(48px,6vw,88px)]`}>
          <h2 id="quiz-title" className={bandTitle}>{asking ? `${info.name}에게 묻습니다` : `${info.name}으로 답한 내용`}</h2>
          {asking ? (
            <div className="flex max-w-[860px] flex-col gap-6">
              <p className="font-bold tabular-nums">질문 {at + 1} / {questions.length}</p>
              <h3 ref={askRef} id="quiz-ask" tabIndex={-1} className={`${labTitle} outline-none`}>{questions[at].ask}</h3>
              <ul aria-labelledby="quiz-ask" className="flex flex-col gap-3">
                {questions[at].options.map((option, i) => (
                  <li key={option.text}>
                    <button
                      type="button"
                      aria-pressed={answers[at] === i}
                      onClick={() => answer(i)}
                      className="min-h-[56px] w-full border-2 border-night bg-white px-5 py-3 text-left text-[19px] font-bold leading-[1.4] hover:bg-fog aria-pressed:bg-night aria-pressed:text-white"
                    >
                      {option.text}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-7">
                {at > 0 && <button type="button" onClick={() => open(at - 1)} className={textLink}>앞 질문으로</button>}
                {editing && <button type="button" onClick={() => setEditing(false)} className={textLink}>바꾸지 않고 결과 보기</button>}
                <button type="button" onClick={() => setMine(base)} className={textLink}>그만두기</button>
              </div>
            </div>
          ) : (
            <>
              <ol className="border-b-2 border-night">
                {questions.map((question, i) => (
                  <li key={question.ask} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 border-t-2 border-night py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                    <span className="text-[17px] leading-[1.5]">{question.ask}</span>
                    <strong className="col-start-1 text-[18px] leading-[1.5] md:col-start-2">{question.options[answers[i]!].text}</strong>
                    <button type="button" onClick={() => open(i)} aria-label={`${question.ask} 답 바꾸기`} className={`${textLink} col-start-2 row-span-2 row-start-1 md:col-start-3 md:row-span-1`}>바꾸기</button>
                  </li>
                ))}
              </ol>
              <button type="button" onClick={() => setMine(base)} className={`${textLink} self-start`}>처음부터 다시 하기</button>
            </>
          )}
          <p className={body}>답은 이 화면에서만 쓰고 저장하거나 보내지 않습니다. 이 사이트에서 직접 쓴 질문이며 정식 검사가 아닙니다.</p>
        </div>
      </section>

      {!asking && (
        <section ref={resultRef} tabIndex={-1} aria-labelledby="match-title" className="scroll-mt-14 outline-none">
          <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
            <div className="flex flex-col gap-4">
              <h2 id="match-title" className={bandTitle}>먼저 볼 직업은 {matches[0].job.name}입니다</h2>
              <p className={`${body} max-w-[44em]`}>답과 가까운 순서로 다섯 개를 골랐습니다. 고른 일감을 가장 크게 보고, 유형 점수와 들어가는 길, 전망을 더했습니다.</p>
            </div>
            <ul className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
              {matches.map(({ job, why, note }) => (
                <JobCard key={job.id} job={job}>
                  <div className="w-full bg-fog px-5 py-4">
                    <p className="font-extrabold">추천한 까닭</p>
                    <ul className={`${body} list-disc pl-5`}>
                      {why.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                    {note && <p className={`${body} mt-1 font-bold text-magenta-deep`}>{note}</p>}
                  </div>
                </JobCard>
              ))}
            </ul>
            <div className="flex max-w-[760px] flex-col gap-3 border-t-2 border-night pt-5">
              <h3 className={itemTitle}>{info.name}에게 맞는 전략</h3>
              <p className="text-[19px] font-bold leading-[1.5]">{info.strength}</p>
              <p className={body}>{info.plan}</p>
              <p className={body}><strong>조심할 것</strong> {info.watch}</p>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
