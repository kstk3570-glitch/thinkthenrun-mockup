import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { OUTLOOK, SOURCES, jobById, majorById, majorPath, rateText, typesOfJob, type Job } from '../lib/career'
import { MAX_JOBS, toggleJob, usePicks } from '../lib/careerPicks'
import { body, itemTitle, textLink } from './ui'

export function PickButton({ job }: { job: Job }) {
  const { jobs } = usePicks()
  const on = jobs.includes(job.id)
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={!on && jobs.length >= MAX_JOBS}
      onClick={() => toggleJob(job.id)}
      aria-label={`${job.name} ${on ? '후보에서 빼기' : '후보에 담기'}`}
      className={`min-h-11 min-w-[112px] shrink-0 border-2 border-night px-4 text-[15px] font-bold disabled:cursor-not-allowed disabled:opacity-35 ${
        on ? 'bg-night text-white' : 'bg-white enabled:hover:bg-night enabled:hover:text-white'
      }`}
    >
      {on ? '담았습니다' : '후보에 담기'}
    </button>
  )
}

/** 전망 한 줄. 확인하지 못한 직업은 그렇게 적습니다. */
export function outlookText(job: Job) {
  if (!job.outlook) return '공개된 자료에서 이 직업의 분류를 확인하지 못했습니다'
  return `${OUTLOOK[job.outlook]}${job.rate ? `, ${rateText(job.rate)}` : ''}`
}

export function JobCard({ job, from, children }: { job: Job; from?: string; children?: ReactNode }) {
  const types = typesOfJob(job)
  const majors = job.majors.filter((id) => id !== from)
  return (
    <li className="flex flex-col items-start gap-4 border-t-2 border-night pt-5">
      <div className="flex w-full items-start justify-between gap-4">
        <h3 className={itemTitle}>{job.name}</h3>
        <PickButton job={job} />
      </div>
      <p className="text-[19px] font-bold leading-[1.5]">{job.what}</p>
      {children}
      <dl className={`${body} grid w-full grid-cols-[92px_minmax(0,1fr)] gap-x-3 gap-y-2`}>
        <dt className="text-[#565B69]">들어가는 길</dt>
        <dd>{job.how}</dd>
        <dt className="text-[#565B69]">전망</dt>
        <dd>{outlookText(job)}</dd>
        {types.length > 0 && (
          <>
            <dt className="text-[#565B69]">일의 성격</dt>
            <dd>{types.join(', ')}</dd>
          </>
        )}
        {majors.length > 0 && (
          <>
            <dt className="text-[#565B69]">{from ? '다른 학과' : '관련 학과'}</dt>
            <dd className="flex flex-wrap gap-x-4">
              {majors.map((id) => (
                <Link key={id} to={majorPath(id)} className="inline-flex min-h-8 items-center font-bold underline underline-offset-4 hover:text-magenta-deep">
                  {majorById(id)!.name}
                </Link>
              ))}
            </dd>
          </>
        )}
      </dl>
    </li>
  )
}

/** 담은 직업을 보여 주고 점수표로 보냅니다. */
export function PickBar() {
  const { jobs } = usePicks()
  if (!jobs.length) return null
  return (
    <div className="sticky bottom-0 z-30 border-t-2 border-night bg-[#FFC21A]">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-[clamp(20px,4vw,56px)] py-2">
        <p className="font-bold" aria-live="polite">
          후보 {jobs.length}/{MAX_JOBS}: {jobs.map((id) => jobById(id)!.name).join(', ')}
        </p>
        <Link to="/career/type#score" className={textLink}>점수표로 비교하기</Link>
      </div>
    </div>
  )
}

export function SourceLinks({ ids, tone = 'dark' }: { ids: (keyof typeof SOURCES)[]; tone?: 'dark' | 'light' }) {
  return (
    <ul className="flex flex-wrap gap-x-7">
      {ids.map((id) => (
        <li key={id}>
          <a
            href={SOURCES[id].url}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-11 items-center text-[15px] font-bold underline underline-offset-4 ${tone === 'light' ? 'hover:text-[#FF8CC0]' : 'hover:text-magenta-deep'}`}
          >
            {SOURCES[id].name}
          </a>
        </li>
      ))}
    </ul>
  )
}

