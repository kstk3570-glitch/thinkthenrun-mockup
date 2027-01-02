import { useEffect, useState } from 'react'
import PageMeta from '../components/PageMeta'
import { FoldMark, foldRow } from '../components/Fold'
import ToolsTabs from '../components/ToolsTabs'
import { Facts, bandTitle, body, itemTitle, pageMain, pageTitle, textLink, wrap } from '../components/ui'
import { ASKS, CHECKED, PACKS, STARTERS, installLine, isStarter, type Skill, type SkillPack } from '../lib/skills'
import { organization, webPage, website } from '../lib/structured-data'
import Scene from '../motion/Scene'

const TITLE = 'Skill 쓰기 | ThinkThenRun'
const DESCRIPTION = 'Three.js와 Blender 작업에 쓸 만한 Skill을 다섯 개씩 골랐습니다. 처음 쓸 세 개와 설치하는 법과 부탁하는 문장, 받기 전에 확인할 것을 정리했습니다.'

const loadSkills = () => import('../motion/skills').then((m) => ({ default: m.createSkills }))

/** 3D를 그릴 수 없는 화면에서 대신 보여 주는 색인 카드 */
function FlatCards() {
  return (
    <svg viewBox="0 0 360 120" preserveAspectRatio="xMidYMax meet" className="h-full w-full">
      {Array.from({ length: 10 }, (_, i) => {
        const dark = i < 5
        const line = dark ? '#FFFFFF' : '#15161C'
        return (
          <g key={i} transform={`translate(${18 + i * 32 + (dark ? 0 : 8)} ${i === 2 ? 14 : i === 7 ? 26 : 46})`}>
            <rect width="28" height="100" rx="3" fill={dark ? '#15161C' : '#FFFFFF'} />
            <circle cx="14" cy="17" r="7" fill="#FFC21A" />
            <path d="M6 33h16M6 40h10" stroke={line} strokeWidth="3" />
          </g>
        )
      })}
      <path d="M14 96h164v24H14z" fill="#FFFFFF" />
      <path d="M182 96h164v24H182z" fill="#15161C" />
    </svg>
  )
}

function CopyButton({ text, label, tone = 'dark' }: { text: string; label: string; tone?: 'dark' | 'light' }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [state])
  const copy = () =>
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(text))
      .then(() => setState('done'), () => setState('failed'))
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${label} 복사`}
      className={`min-h-11 min-w-[104px] shrink-0 border-2 px-4 text-[15px] font-bold ${
        tone === 'light' ? 'border-white text-white hover:bg-white hover:text-night' : 'border-night hover:bg-night hover:text-white'
      }`}
    >
      <span aria-live="polite">{state === 'done' ? '복사했습니다' : state === 'failed' ? '직접 선택해 주세요' : '복사'}</span>
    </button>
  )
}

function SkillName({ pack, skill }: { pack: SkillPack; skill: Skill }) {
  return (
    <a
      href={`${pack.url}/tree/main/skills/${skill.name}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${skill.name} 원본 보기`}
      className={textLink}
    >
      {skill.name}
    </a>
  )
}

function Ask({ skill }: { skill: Skill }) {
  return (
    <div className="flex flex-col items-start gap-4 bg-white p-[clamp(20px,2.4vw,32px)]">
      <h4 className="font-extrabold">이렇게 부탁하세요</h4>
      <p className="grow text-[18px] leading-[1.7]">{skill.ask}</p>
      <CopyButton text={skill.ask} label={`${skill.title} 부탁 문장`} />
    </div>
  )
}

function Pack({ pack }: { pack: SkillPack }) {
  return (
    <section aria-labelledby={`${pack.id}-title`} className="bg-fog">
      <div className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,7vw,104px)] ${pack.id === 'three' ? 'pt-[clamp(56px,7vw,104px)]' : ''}`}>
        <div className="flex flex-col items-start gap-3">
          <h2 id={`${pack.id}-title`} className={bandTitle}>{pack.title}</h2>
          <p className={`${body} max-w-[40em] text-[#444855]`}>{pack.intro}</p>
        </div>
        <div className="border-b-2 border-night">
          {pack.skills.filter((skill) => !isStarter(skill)).map((skill) => (
            <details key={skill.name} className="group border-t-2 border-night">
              <summary className={foldRow}>
                <h3 className={itemTitle}>{skill.title}</h3>
                <span className="text-[17px] font-bold leading-[1.5]">{skill.when}</span>
                <FoldMark />
              </summary>
              <div className="grid gap-x-12 gap-y-5 pb-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]">
                <div className="flex flex-col items-start gap-2">
                  <p className={`${body} text-[#444855]`}>{skill.adds}</p>
                  <SkillName pack={pack} skill={skill} />
                </div>
                <Ask skill={skill} />
              </div>
            </details>
          ))}
        </div>
        <p className={`${body} max-w-[44em]`}>
          <strong>준비할 것</strong> {pack.needs}
        </p>
      </div>
    </section>
  )
}

export default function Skills() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun Skill 쓰기"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/ai-guide/skills', TITLE, DESCRIPTION), organization] }}
      />

      <div className="bg-magenta">
        <div className={`${wrap} flex flex-col gap-6 pt-[clamp(24px,3vw,40px)]`}>
          <ToolsTabs />
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h1 className={pageTitle}>Skill</h1>
            <p className="max-w-[25em] pb-2 text-[clamp(18px,1.5vw,21px)] font-bold leading-[1.6]">
              AI에게 일하는 법을 적어 주는 안내서입니다. Three.js와 Blender에 쓸 만한 것을 다섯 개씩 골랐습니다.
            </p>
          </div>
        </div>
        <Scene
          load={loadSkills}
          watch={0}
          start={3.6}
          fallback={<FlatCards />}
          label="색인 카드 열 장이 차례로 솟는 3D 모션"
          className="h-[clamp(260px,32vw,460px)]"
        />
      </div>

      <section aria-labelledby="start-title" className="bg-[#4CC3F5]">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-3">
            <h2 id="start-title" className={bandTitle}>처음이라면 이 3개부터</h2>
            <p className={`${body} max-w-[42em]`}>
              차례로 쓰면 Blender 모형 하나를 웹 페이지에 띄울 수 있습니다. 한 번에 다 시키지 말고 결과를 보고 넘어가세요.
            </p>
          </div>
          <ol className="grid gap-x-8 gap-y-12 lg:grid-cols-3">
            {STARTERS.map(({ pack, skill }, i) => (
              <li key={skill.name} className="flex flex-col gap-5 border-t-2 border-night pt-5">
                <div className="flex grow flex-col items-start gap-1">
                  <h3 className={itemTitle}>{i + 1}. {skill.title}</h3>
                  <SkillName pack={pack} skill={skill} />
                  <p className={body}>{skill.adds}</p>
                </div>
                <Ask skill={skill} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="what-title">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="what-title" className={bandTitle}>같은 설명을 매번 다시 하지 않아도 됩니다</h2>
            <p className={`${body} max-w-[42em]`}>
              Skill은 <code>SKILL.md</code>라는 글과 참고 자료를 담은 폴더입니다. 설치해 두면 AI가 필요한 순간에 꺼내 읽고 그 방법대로
              일합니다. 여기서는 Claude Code를 기준으로 설명합니다.
            </p>
          </div>
          <Facts
            line="border-night"
            items={[
              ['평소에는 제목만', 'AI는 Skill의 이름과 짧은 설명만 알고 있습니다.'],
              ['필요할 때 펼치기', '부탁한 내용이 설명과 맞으면 본문을 읽습니다.'],
              ['직접 부르기', '문장 맨 앞에 /와 이름을 쓰면 꼭 그 Skill을 씁니다.'],
              ['프로그램은 따로', 'Blender 같은 프로그램은 들어 있지 않습니다. 직접 설치해야 합니다.']
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="safe-title" className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="safe-title" className={bandTitle}>받기 전에 이것만은 확인하세요</h2>
            <p className={`${body} max-w-[42em]`}>
              Skill은 남이 쓴 지시문이고, 실행되는 코드가 들어 있기도 합니다. AI는 그 지시를 따라 내 컴퓨터에서 명령을 실행할 수 있습니다.
            </p>
          </div>
          <Facts
            line="border-night"
            items={[
              ['원본 읽기', 'SKILL.md와 scripts 폴더를 먼저 봅니다. 어렵다면 AI에게 위험한 명령이 있는지 물어보세요.'],
              ['허락 범위 보기', 'allowed-tools에 적힌 도구는 묻지 않고 쓸 수 있습니다. 너무 넓으면 설치하지 마세요.'],
              ['파일 복사해 두기', 'Blender Skill은 파일을 실제로 고칩니다. 원본 .blend는 따로 두고 복사본으로 일하세요.'],
              ['필요한 것만', '많이 깔수록 설명이 잘려 엉뚱한 것을 고를 수 있습니다. 안 쓰는 것은 지우세요.']
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="install-title" className="bg-night text-white">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="install-title" className={bandTitle}>한 줄씩 붙여 넣어 설치합니다</h2>
          <ol className="flex flex-col gap-10">
            <li className="flex flex-col gap-3">
              <h3 className={itemTitle}>1. 작업할 폴더에서 터미널을 엽니다</h3>
              <p className={`${body} max-w-[44em] text-[#D5D8E2]`}>
                Claude Code와 Node.js, Git이 있어야 합니다. 설치한 Skill은 이 폴더에서만 씁니다. 모든 폴더에서 쓰려면 명령 끝에 <code>-g</code>를 붙이세요.
              </p>
            </li>
            <li className="flex flex-col gap-4">
              <h3 className={itemTitle}>2. 필요한 쪽을 붙여 넣습니다</h3>
              <div className="grid gap-6 lg:grid-cols-2">
                {PACKS.map((pack) => (
                  <div key={pack.id} className="flex min-w-0 flex-col items-start gap-4 border-2 border-white/40 p-[clamp(20px,2.4vw,32px)]">
                    <h4 className="text-[21px] font-extrabold">{pack.label}</h4>
                    {[
                      { name: '처음 쓰는 것만', skills: pack.skills.filter(isStarter) },
                      { name: '다섯 개 모두', skills: pack.skills }
                    ].map(({ name, skills }) => (
                      <div key={name} className="flex w-full flex-col items-start gap-3 border-t border-white/40 pt-4">
                        <h5 className="font-bold">{name}</h5>
                        <code className="text-[15px] leading-[1.75] text-[#D5D8E2]">{installLine(pack.repo, skills)}</code>
                        <CopyButton text={installLine(pack.repo, skills)} label={`${pack.label} ${name} 설치 명령`} tone="light" />
                      </div>
                    ))}
                    <a href={pack.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:text-[#FF8CC0]">
                      {pack.label} Skill 원본 보기
                    </a>
                  </div>
                ))}
              </div>
            </li>
            <li className="flex flex-col gap-3">
              <h3 className={itemTitle}>3. 들어왔는지 확인합니다</h3>
              <p className={`${body} max-w-[44em] text-[#D5D8E2]`}>
                Claude Code에서 <code>/skills</code>를 입력하면 목록이 나옵니다. 방금 설치한 것이 없으면 <code>/reload-skills</code>를 입력해 보세요.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {PACKS.map((pack) => <Pack key={pack.id} pack={pack} />)}

      <section aria-labelledby="ask-title">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="ask-title" className={bandTitle}>Skill이 있어도 부탁은 구체적으로</h2>
          <ul>
            {ASKS.map((item) => (
              <li key={item.bad} className="grid gap-x-10 gap-y-2 border-t-2 border-night py-7 md:grid-cols-[3fr_6fr_5fr] md:items-baseline">
                <p className="text-[19px] leading-[1.55] text-[#565B69]"><span className="block text-[15px]">이 말 대신</span>{item.bad}</p>
                <p className="text-[19px] font-bold leading-[1.55]"><span className="block text-[15px] text-magenta-deep">이렇게</span>{item.good}</p>
                <p className={`${body} text-[#444855]`}>{item.why}</p>
              </li>
            ))}
          </ul>
          <p className={`${body} max-w-[44em]`}>
            AI가 Skill을 쓰지 않는 것 같으면 문장 맨 앞에 이름을 직접 적으세요. 대화가 길어져 처음 방법을 잊은 듯할 때도 다시 부르면 됩니다.
          </p>
          <p className="max-w-[52em] text-[15px] leading-[1.6] text-[#565B69]">
            {CHECKED}에 각 Skill의 공개 문서를 읽고 고른 목록입니다. 직접 써 본 후기는 아닙니다. 두 묶음 모두 개인이나 단체가 무료로 공개한 것이며(MIT
            라이선스), Three.js와 Blender의 공식 제품이 아닙니다.
          </p>
          <div className="flex flex-wrap gap-x-7">
            <a href="https://code.claude.com/docs/en/skills" target="_blank" rel="noreferrer" className={textLink}>Claude Code의 Skill 안내(영어)</a>
            <a href="https://support.claude.com/en/articles/12512180-use-skills-in-claude" target="_blank" rel="noreferrer" className={textLink}>
              Claude 앱에서 Skill 쓰기(영어)
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
