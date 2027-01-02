import { useState } from 'react'
import { Link } from 'react-router-dom'
import FactoryTabs from '../components/FactoryTabs'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, pageTitle, textLink, wrap } from '../components/ui'
import { organization, webPage, website } from '../lib/structured-data'
import FactoryMotion from '../motion/FactoryMotion'
import { usePlaying } from '../motion/usePlaying'

const TITLE = '소프트웨어 공장 | ThinkThenRun'
const DESCRIPTION = '생각 한 줄이 AI의 제작과 사람의 확인을 거쳐 공개되기까지, 혼자 돌리는 소프트웨어 공장의 네 단계와 실제 기록입니다.'

const STAGES = [
  { name: 'THINK', label: '생각', who: '사람', work: '만들고 싶은 것을 한 줄로 적습니다. 긴 기획서는 쓰지 않습니다.', next: '무엇이 되면 끝인지 정해지면 넘어갑니다.' },
  { name: 'MAKE', label: '제작', who: 'AI', work: '코드와 3D 모델, 글의 초안을 만들고 휴대폰과 PC 크기에서 스스로 돌려 봅니다.', next: '미리보기가 열리면 넘어갑니다. 공개된 사이트는 아직 그대로입니다.' },
  { name: 'CHECK', label: '확인', who: '사람', work: '미리보기를 직접 써 보고 공개할지, 고칠지, 그만둘지 정합니다.', next: '사람이 공개하자고 말해야만 넘어갑니다. 말이 없으면 라인이 멈춥니다.' },
  { name: 'RUN', label: '운영', who: '사람과 AI', work: 'AI가 공개하고 실제 주소를 열어 확인합니다. 그 뒤에는 쓰는 사람의 말이 다시 첫 단계로 들어옵니다.', next: '고칠 것이 나오면 THINK로 돌아갑니다.' }
]

// 저장소의 풀 리퀘스트 21번과 작업 기록에서 옮긴 시각입니다(한국 시간).
const CASE: { time: string; stage: number; who: string; text: string }[] = [
  { time: '15:21', stage: 0, who: '사람', text: '“빠르게 걷기, 빠르게 달리기 기능 넣어 줘.”' },
  { time: '15:26', stage: 1, who: 'AI', text: '초속 6m로 걷고 9.5m로 달리는 단추를 만들었습니다. PC와 휴대폰 크기 화면에서 속도를 재고, 게임 두 경로를 끝까지 마쳤습니다.' },
  { time: '15:27', stage: 2, who: '사람', text: '바뀐 점을 읽고 ‘지금 배포’를 골랐습니다.' },
  { time: '15:28', stage: 3, who: 'AI', text: '공개하고, 실제 주소를 열어 두 단추가 켜지고 꺼지는 것을 확인했습니다.' }
]

export default function Factory() {
  const [station, setStation] = useState(2)
  const [playing, setPlaying] = usePlaying()
  const stage = STAGES[station]

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/factory.png"
        imageAlt="THINK 글자가 기계와 사람의 확인을 거쳐 자동차와 초대장이 되어 나오는 3D 공장"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/factory', TITLE, DESCRIPTION), organization] }}
      />

      <FactoryTabs />
      <div className="bg-[#4CC3F5]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-[clamp(40px,5vw,72px)]`}>
          <h1 className={`${pageTitle} max-w-[10em] text-balance`}>불이 켜진 1인 소프트웨어 공장</h1>
          <p className="max-w-[24em] pb-2 text-[clamp(18px,1.5vw,21px)] font-bold leading-[1.6]">
            만드는 일은 AI가 합니다. 내보내기 전에는 반드시 사람이 봅니다.
          </p>
        </div>
        <FactoryMotion playing={playing} station={station} className="mt-4 h-[clamp(320px,38vw,560px)]" />
        <div className={`${wrap} flex flex-col gap-7 pb-[clamp(48px,6vw,88px)]`}>
          <div className="flex flex-wrap items-stretch gap-3">
            <div role="group" aria-label="단계 고르기" className="grid flex-[1_1_320px] grid-cols-2 border-2 border-night sm:grid-cols-4">
              {STAGES.map(({ name, label }, i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={i === station}
                  onClick={() => setStation(i)}
                  className={`min-h-[60px] px-3 text-[17px] font-extrabold ${i === station ? 'bg-night text-white' : 'hover:bg-white'}`}
                >
                  {name} <span className="font-bold">{label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={`공장 모션 ${playing ? '멈춤' : '재생'}`}
              className="min-h-[52px] min-w-[76px] border-2 border-night bg-white font-bold"
            >
              {playing ? '멈춤' : '재생'}
            </button>
          </div>
          <dl aria-live="polite" className="grid gap-x-12 gap-y-5 md:min-h-[130px] md:grid-cols-[1fr_2fr_2fr]">
            {[
              ['누가', stage.who],
              ['하는 일', stage.work],
              ['넘어가는 조건', stage.next]
            ].map(([name, text], i) => (
              <div key={name}>
                <dt className="font-bold">{name}</dt>
                <dd className={i ? 'mt-1 text-[19px] leading-[1.6]' : 'text-[clamp(30px,3.4vw,46px)] font-extrabold leading-[1.25]'}>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section id="case" aria-labelledby="case-title" className="scroll-mt-14">
        <div className={`${wrap} flex flex-col gap-[clamp(32px,4vw,56px)] py-[clamp(64px,8vw,120px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="case-title" className={bandTitle}>
              한 줄이 기능이 되기까지 7분
            </h2>
            <p className={`${body} max-w-[40em]`}>
              2027년 1월 2일, 3D 게임 <Link to="/services/boramae" className="font-bold underline underline-offset-4 hover:text-magenta-deep">보라매 하원길</Link>에서 실제로 있었던
              일입니다. 시각은 작업 기록과 저장소에서 옮겼습니다.
            </p>
          </div>
          <ol>
            {CASE.map(({ time, stage: i, who, text }) => (
              <li
                key={time}
                className={`grid gap-x-8 gap-y-1 border-t-2 border-night py-6 md:grid-cols-[130px_220px_1fr] md:items-baseline ${i === 2 ? '-mx-5 bg-[#FFC21A] px-5' : ''}`}
              >
                <time dateTime={`2027-01-02T${time}+09:00`} className="text-[clamp(26px,2.6vw,36px)] font-extrabold leading-[1.3] tabular-nums">
                  {time}
                </time>
                <p className="text-[19px] font-extrabold leading-[1.5]">
                  {STAGES[i].name}, {who}
                </p>
                <p className="text-[19px] leading-[1.6]">{text}</p>
              </li>
            ))}
          </ol>
          <p className={`${body} max-w-[44em]`}>
            작은 기능이라 빨랐습니다. 새 게임 하나는 몇 시간이 걸리고, 확인에서 되돌아가는 일도 있습니다. 걸러진 것과 놓친 것은{' '}
            <Link to="/insights/what-i-hand-to-ai" className="font-bold underline underline-offset-4 hover:text-magenta-deep">
              AI에게 맡기는 일, 맡기지 않는 일
            </Link>
            에 적었습니다.
          </p>
        </div>
      </section>

      <section aria-labelledby="light-title" className="bg-night text-white">
        <div className={`${wrap} flex flex-col gap-[clamp(32px,4vw,56px)] py-[clamp(64px,8vw,120px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="light-title" className={bandTitle}>
              불을 끄지 않는 까닭
            </h2>
            <p className={`${body} max-w-[40em] text-[#D5D8E2]`}>
              AI가 만들고 검사한 것을 사람이 보지 않고 내보내는 방식을 ‘불 꺼진 공장’이라고 부릅니다. 이곳은 불을 켜 둡니다. 아래 네 가지는 기계가 정하지 않습니다.
            </p>
          </div>
          <Facts
            line="border-[#FFC21A]"
            items={[
              ['공개', '한 번 내보낸 것은 누군가 이미 봤을 수 있습니다.'],
              ['돈', '쓸 수 있는 한도를 사람이 먼저 정하고, 넘으면 멈춰서 묻습니다.'],
              ['나에 대한 말', '나를 어떻게 소개할지는 검색해도 나오지 않습니다.'],
              ['지우는 일', '되돌릴 수 없는 일은 지우는 대신 먼저 내려 둡니다.']
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="next-title" className="bg-[#FF8CC0]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-7 py-[clamp(56px,7vw,96px)]`}>
          <div className="flex max-w-[36em] flex-col gap-3">
            <h2 id="next-title" className={itemTitle}>
              이 라인에 무엇을 올릴 수 있을까요
            </h2>
            <p className="text-[19px] leading-[1.6]">만들 수 있는 것을 상품으로 정리했습니다. 사람도, 사람을 대신하는 AI도 같은 스펙을 읽습니다.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link to="/services/factory/products" className="inline-flex min-h-[52px] items-center bg-night px-[26px] text-[17px] font-bold text-white hover:bg-[#30333D]">
              상품 보기
            </Link>
            <Link to="/services/factory/order" className={`${textLink} hover:!text-white`}>
              AI 주문 체험하기
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
