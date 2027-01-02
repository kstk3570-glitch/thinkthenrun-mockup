import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import FlatCandles from '../components/FlatCandles'
import { Facts, bandTitle, body, pageMain, pageTitle, textLink, wrap } from '../components/ui'
import { readInvite } from '../lib/invite'
import { trySample } from '../lib/sampleMarket'
import { ORGANIZATION_ID, SITE_URL, organization, webPage, website } from '../lib/structured-data'
import FactoryMotion from '../motion/FactoryMotion'
import Scene from '../motion/Scene'
import { usePlaying } from '../motion/usePlaying'

const TITLE = '서비스 | ThinkThenRun'
const DESCRIPTION = '한 줄로 초대장을 만드는 한줄모임초대, AI끼리 주문하고 데모로 결제하는 1인 소프트웨어 공장, 바닷가 도시를 달리는 3D 자동차 경주 게임, 큰 날개 생물을 타고 서울 하늘을 날며 드론을 떨어뜨리는 3D 게임, 눈 내린 보라매공원을 걷는 3D 데모게임, 실제 돈 없이 매매 규칙을 시험하는 코인 자동매매 실험실입니다.'

const EXAMPLES = [
  '다음 주 토요일 저녁 강남에서 회사 동료 10명 회식',
  '이번 일요일 2시 성수에서 친구 6명 생일 파티',
  '5월 9일 가평에서 가족 4명 캠핑'
]

const percent = (value: number) => `${value >= 0 ? '+' : '−'}${Math.abs(value * 100).toFixed(1)}%`

function InviteBand() {
  const [draft, setDraft] = useState(EXAMPLES[0])
  const [invite, setInvite] = useState(() => readInvite(EXAMPLES[0]))
  const input = useRef(invite)
  const sceneRef = useRef<HTMLDivElement>(null)
  input.current = invite
  const open = (line: string) => {
    if (!line.trim()) return
    setDraft(line)
    setInvite(readInvite(line))
    // 좁은 화면에서는 카드가 아래에 있어 보이는 곳까지 내려갑니다.
    sceneRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    open(draft)
  }

  return (
    <section aria-labelledby="invite-title" className="-mt-px bg-[#FFC21A]">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-center gap-x-10 pt-[clamp(40px,5vw,72px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="flex flex-col items-start gap-5">
          <h2 id="invite-title" className={bandTitle}>
            한 줄만 쓰면 초대장이 됩니다
          </h2>
          <p className={`${body} max-w-[32em]`}>
            <strong>한줄모임초대</strong>는 언제, 어디서, 누구와 만나는지 한 줄로 적으면 AI가 초대장을 완성하는 서비스입니다. 지금 운영하고
            있습니다.
          </p>
          <form onSubmit={submit} className="flex w-full max-w-[560px] flex-col gap-3">
            <label htmlFor="invite-line" className="font-bold">
              한 줄을 바꿔 보세요
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                id="invite-line"
                value={draft}
                maxLength={60}
                onChange={(event) => setDraft(event.target.value)}
                className="min-h-[52px] min-w-0 flex-[1_1_260px] border-2 border-night bg-white px-4 text-[17px]"
              />
              <button type="submit" className="min-h-[52px] bg-night px-6 text-[17px] font-bold text-white hover:bg-[#30333D]">
                펼치기
              </button>
            </div>
            <div className="flex flex-wrap gap-x-5">
              {['회식', '생일', '캠핑'].map((name, i) => (
                <button key={name} type="button" onClick={() => open(EXAMPLES[i])} className={textLink}>
                  {name} 예시
                </button>
              ))}
            </div>
          </form>
        </div>
        <div ref={sceneRef} className="-mx-[clamp(20px,4vw,56px)] lg:ml-0">
          <Scene
            load={loadInvite(input)}
            watch={invite}
            label={`입체 초대장: ${[invite.title, invite.when, invite.where, invite.who].filter(Boolean).join(', ')}`}
            className="h-[clamp(360px,46vw,620px)]"
          />
        </div>
      </div>
      <div className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,6vw,88px)] pt-6`}>
        <Facts
          line="border-night"
          items={[
            ['한줄초대, 한줄카드', '초대장뿐 아니라 인사 카드도 한 줄로 만듭니다.'],
            ['감성초대, 정성초대', 'AI가 그린 그림을 쓰거나, 내 사진을 넣습니다.'],
            ['배경음악', '모임 분위기에 맞는 음악을 AI가 추천합니다.'],
            ['카카오톡 공유', '종단간 암호화로 서버 관리자도 내용을 볼 수 없습니다.']
          ]}
        />
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <a
            href="https://thinkthenrun.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] items-center bg-night px-[26px] text-[17px] font-bold text-white hover:bg-[#30333D]"
          >
            한줄모임초대 열기
          </a>
          <p className="max-w-[36em] text-[15px] leading-[1.6]">
            위 입체 카드는 이 페이지의 소개 모션입니다. 실제 초대장은 서비스에서 AI가 만듭니다.
          </p>
        </div>
      </div>
    </section>
  )
}

function FactoryBand() {
  const [playing, setPlaying] = usePlaying()
  return (
    <section aria-labelledby="factory-title" className="bg-[#4CC3F5]">
      <div className={`${wrap} flex flex-col gap-5 pt-[clamp(56px,7vw,104px)]`}>
        <h2 id="factory-title" className={bandTitle}>
          생각을 넣으면 서비스가 나옵니다
        </h2>
        <p className={`${body} max-w-[40em]`}>
          <strong>소프트웨어 공장</strong>은 AI가 만들고 사람이 확인해 내보내는 1인 공장입니다. 내 AI가 상품 스펙을 읽고 공장의 AI에게 주문하며, 내가 정한 한도 안에서만
          결제합니다. 결제는 실제 돈이 오가지 않는 데모입니다.
        </p>
      </div>
      <FactoryMotion playing={playing} className="mt-4 h-[clamp(300px,36vw,580px)]" />
      <div className={`${wrap} flex flex-wrap items-center gap-x-7 gap-y-3 pb-[clamp(48px,5vw,76px)] pt-5`}>
        <Link to="/services/factory" className="inline-flex min-h-[52px] items-center bg-night px-[26px] text-[17px] font-bold text-white hover:bg-[#30333D]">
          공장 들여다보기
        </Link>
        <Link to="/services/factory/products" className={textLink}>
          상품 보기
        </Link>
        <Link to="/services/factory/order" className={textLink}>
          AI 주문 체험하기
        </Link>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={`생산 라인 모션 ${playing ? '멈춤' : '재생'}`}
          className="min-h-[52px] min-w-[76px] border-2 border-night font-bold sm:ml-auto"
        >
          {playing ? '멈춤' : '재생'}
        </button>
      </div>
    </section>
  )
}

function RaceBand() {
  return (
    <section aria-labelledby="race-title" className="relative flex min-h-[clamp(460px,52vw,760px)] items-end overflow-hidden bg-night text-white">
      <img
        src={`${import.meta.env.BASE_URL}race/poster.jpg?v=1`}
        alt="게임 화면. 노을 진 바닷가 도시에서 자동차들이 경주하고 있다."
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-transparent" />
      <div className={`${wrap} relative flex w-full flex-col items-start gap-5 pb-[clamp(40px,5vw,72px)] pt-40`}>
        <h2 id="race-title" className={bandTitle}>
          바닷가 도시를 달려 새 차를 모읍니다
        </h2>
        <p className={`${body} max-w-[40em]`}>
          <strong>너울 레이스</strong>는 지어낸 섬 도시 너울시를 달리는 3D 자동차 경주 게임입니다. 빌딩숲과 긴 다리, 풍차 언덕을 달리며 다섯 대와 겨루고, 모은 조개로 차 일곱
          대를 하나씩 사세요.
        </p>
        <Link to="/services/race" className="inline-flex min-h-[52px] items-center bg-[#FFC21A] px-[26px] text-[17px] font-extrabold text-night hover:bg-white">
          달리러 가기
        </Link>
      </div>
    </section>
  )
}

function SeoulBand() {
  return (
    <section aria-labelledby="seoul-title" className="relative flex min-h-[clamp(460px,52vw,760px)] items-end overflow-hidden bg-night text-white">
      <img
        src={`${import.meta.env.BASE_URL}seoul/poster.jpg?v=4`}
        alt="게임 화면. 거대한 날개 생물 나래가 해 질 녘 서울 위에서 드론에 불을 뿜고 있다."
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-transparent" />
      <div className={`${wrap} relative flex w-full flex-col items-start gap-5 pb-[clamp(40px,5vw,72px)] pt-40`}>
        <h2 id="seoul-title" className={bandTitle}>
          나래를 타고 서울 하늘을 지킵니다
        </h2>
        <p className={`${body} max-w-[40em]`}>
          <strong>서울 하늘 여행</strong>은 실제 지도로 만든 서울 전체를 날아다니는 3D 게임입니다. 드론을 피하고 불로 떨어뜨리며 목적지에
          닿으면 다음 단계가 시작됩니다. 열 단계를 지나면 롯데월드타워에 도착합니다.
        </p>
        <Link to="/services/seoul" className="inline-flex min-h-[52px] items-center bg-[#FFC21A] px-[26px] text-[17px] font-extrabold text-night hover:bg-white">
          여행 떠나기
        </Link>
      </div>
    </section>
  )
}

function GameBand() {
  return (
    <section aria-labelledby="game-title" className="relative flex min-h-[clamp(460px,52vw,760px)] items-end overflow-hidden bg-night text-white">
      <img
        src={`${import.meta.env.BASE_URL}boramae/poster.jpg`}
        alt="게임 화면. 눈 내린 저녁, 보라매 현대아파트 둘레 길을 눈사람과 장애물, 무인차가 막고 있다."
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-transparent" />
      <div className={`${wrap} relative flex w-full flex-col items-start gap-5 pb-[clamp(40px,5vw,72px)] pt-40`}>
        <h2 id="game-title" className={bandTitle}>
          눈 덮인 보라매를 걸어 아이를 데려옵니다
        </h2>
        <p className={`${body} max-w-[40em]`}>
          <strong>보라매 하원길</strong>은 보라매공원과 둘레 동네의 실제 지도 위에서 하는 3D 데모게임입니다. 아파트 문 앞에서 출발해 학교, 병원, 지하철역 등
          17곳 가운데 고른 곳에 들르고 집으로 돌아오세요. 설치 없이 브라우저에서 바로 합니다.
        </p>
        <Link to="/services/boramae" className="inline-flex min-h-[52px] items-center bg-[#FFC21A] px-[26px] text-[17px] font-extrabold text-night hover:bg-white">
          게임 하러 가기
        </Link>
      </div>
    </section>
  )
}

// 장면은 처음 한 번만 만들고, 바뀌는 값은 ref로 읽습니다.
const loadInvite = (input: { current: ReturnType<typeof readInvite> }) => () =>
  import('../motion/invite').then((m) => ({ default: m.createInvite(input) }))
const loadCandles = (input: { current: ReturnType<typeof trySample> }) => () =>
  import('../motion/candles').then((m) => ({ default: m.createCandles(input) }))

function CoinBand() {
  const [run, setRun] = useState(() => trySample(5, 20))
  const input = useRef(run)
  input.current = run
  const buys = run.fills.filter((fill) => fill.side === 'buy').length

  return (
    <section aria-labelledby="coin-title" className="border-b border-white/25 bg-night text-white">
      <div className={`${wrap} flex flex-col gap-5 pt-[clamp(56px,7vw,104px)]`}>
        <h2 id="coin-title" className={bandTitle}>
          돈을 걸기 전에 규칙부터 시험합니다
        </h2>
        <p className={`${body} max-w-[40em] text-[#D5D8E2]`}>
          <strong className="text-white">코인 자동매매 실험실</strong>은 실제 시세로 매매 규칙을 돌려 보는 모의매매입니다. 실제 주문은 넣지
          않습니다.
        </p>
      </div>
      <Scene
        load={loadCandles(input)}
        watch={run}
        tone="light"
        fallback={<FlatCandles run={run} />}
        label="입체 봉차트 위에서 이동평균선과 사고판 자리가 바뀌는 모션"
        className="mt-4 h-[clamp(300px,38vw,560px)]"
      />
      <div className={`${wrap} flex flex-col gap-12 pb-[clamp(64px,8vw,120px)] pt-8`}>
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="text-[17px] leading-[1.65] text-[#D5D8E2]">
              막대를 움직이면 사고파는 자리가 바뀝니다. 흰 표시는 산 자리, 노란 표시는 판 자리입니다.
            </p>
            {(
              [
                ['fast', '짧은 평균', 2, 15],
                ['slow', '긴 평균', 16, 45]
              ] as const
            ).map(([key, label, min, max]) => (
              <label key={key} htmlFor={`coin-${key}`} className="grid grid-cols-[88px_1fr_64px] items-center gap-4 font-bold">
                {label}
                <input
                  id={`coin-${key}`}
                  type="range"
                  min={min}
                  max={max}
                  value={run[key]}
                  onChange={(event) => {
                    const value = Number(event.target.value)
                    setRun(key === 'fast' ? trySample(value, run.slow) : trySample(run.fast, value))
                  }}
                  className="h-11 w-full min-w-0 cursor-grab accent-magenta"
                />
                <span className="text-right tabular-nums">{run[key]}개 봉</span>
              </label>
            ))}
          </div>
          <div className="flex flex-col gap-4" aria-live="polite">
            <div className="grid grid-cols-3 gap-4">
              {[
                ['산 횟수', `${buys}번`],
                ['이 규칙대로', percent(run.result)],
                ['그냥 들고 있기', percent(run.hold)]
              ].map(([name, value]) => (
                <div key={name}>
                  <p className="text-[clamp(26px,3.4vw,44px)] font-extrabold leading-[1.2] tabular-nums">{value}</p>
                  <p className="text-[15px] text-[#D5D8E2]">{name}</p>
                </div>
              ))}
            </div>
            <p className="text-[15px] leading-[1.6] text-[#D5D8E2]">
              이 차트의 가격은 지어낸 예시입니다. 계산은 실험실과 같은 코드로 합니다. 실제 수익을 뜻하지 않으며 투자 권유가 아닙니다.
            </p>
          </div>
        </div>
        <Facts
          line="border-white"
          items={[
            ['실제 시세', 'Binance 공개 시세로 비트코인과 이더리움의 15분봉을 봅니다.'],
            ['규칙 아홉 가지', '이동평균, RSI, 볼린저 밴드, 슈퍼트렌드, TriCore 등을 고를 수 있습니다.'],
            ['비용까지 계산', '수수료 0.1%와 체결 오차 0.05%를 빼고 봅니다.'],
            ['빠진 시세는 멈춤', '시세가 중간에 비면 모의매매를 멈추고 알려 줍니다.']
          ]}
        />
        <Link
          to="/services/coin-trading"
          className="inline-flex min-h-[52px] items-center self-start bg-white px-[26px] text-[17px] font-bold text-night hover:text-magenta-deep"
        >
          실험실 열기
        </Link>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/services.png"
        imageAlt="ThinkThenRun 서비스"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            webPage('/services', TITLE, DESCRIPTION),
            organization,
            {
              '@type': 'Service',
              '@id': `${SITE_URL}/services#service-invite`,
              name: '한줄모임초대',
              url: 'https://thinkthenrun.com',
              provider: { '@id': ORGANIZATION_ID },
              serviceType: '모임/초대 서비스',
              description: '언제, 어디서, 누구와 만나는지 한 줄로 적으면 AI가 초대장을 완성하는 서비스.'
            }
          ]
        }}
      />
      <div className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-[clamp(40px,5vw,72px)]`}>
          <h1 className={pageTitle}>서비스</h1>
          <p className="max-w-[24em] pb-2 text-[clamp(18px,1.5vw,21px)] leading-[1.6]">혼자 만들고 직접 운영합니다. 여기서 바로 만져 보세요.</p>
        </div>
      </div>
      <InviteBand />
      <FactoryBand />
      <RaceBand />
      <SeoulBand />
      <GameBand />
      <CoinBand />
    </main>
  )
}
