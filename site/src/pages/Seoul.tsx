import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, textLink, wrap } from '../components/ui'
import { organization, webPage, website } from '../lib/structured-data'
import { LEVELS } from '../seoul/levels'
import { COURSES, PLACES } from '../seoul/places'
import SkyScreen from '../seoul/SkyScreen'

const TITLE = '서울 하늘 여행 | ThinkThenRun'
const DESCRIPTION = '거대한 날개 생물 나래를 타고 실제 지도로 만든 3D 서울을 날며 드론을 피하고 불로 떨어뜨려 열 단계의 목적지에 닿는 게임. 브라우저에서 바로 합니다.'

const link = 'font-bold underline underline-offset-4 hover:text-magenta-deep'
const out = { target: '_blank', rel: 'noreferrer', className: link } as const
const nameOf = (id: string) => PLACES.find((p) => p.id === id)!.name

export default function Seoul() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/seoul.jpg"
        imageAlt="거대한 날개 생물 나래가 서울 하늘에서 드론에 불을 뿜는 게임 화면"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/seoul', TITLE, DESCRIPTION), organization] }}
      />
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-3 py-[clamp(24px,3vw,44px)]`}>
        <h1 className={bandTitle}>서울 하늘 여행</h1>
        <p className="max-w-[28em] pb-1 text-[17px] leading-[1.6]">건물 48만 채가 실제 자리에 선 서울을 거대한 날개 생물 나래를 타고 날아갑니다. 드론을 피하고 불로 떨어뜨리며 열 단계의 목적지를 차례로 찾아갑니다.</p>
      </div>
      <SkyScreen />

      <section aria-labelledby="level-title" className={`${wrap} flex flex-col gap-9 pt-[clamp(56px,7vw,104px)]`}>
        <h2 id="level-title" className={bandTitle}>
          열 단계를 이어 나는 길
        </h2>
        <p className={`${body} max-w-[44em]`}>
          경복궁 북쪽에서 떠나 목적지에 닿으면 멈추지 않고 다음 단계가 시작됩니다. 갈수록 드론이 많고 튼튼해지며 더 자주, 더 빠르게 덤빕니다. 드론이 들이받거나 체력이 다하면 나래가 떨어지고
          단계가 끝납니다. 떨어진 단계부터 다시 도전하거나 1단계부터 새로 시작할 수 있습니다.
        </p>
        <ol className="grid gap-x-[clamp(28px,4vw,72px)] sm:grid-cols-2">
          {LEVELS.map(({ n, place, note }) => (
            <li key={n} className="flex gap-5 border-t-2 border-night py-4">
              <span className="w-[4.2em] flex-none text-[20px] font-extrabold leading-[1.4]">{n}단계</span>
              <span className="text-[17px] leading-[1.6]">
                <strong className="block text-[20px] leading-[1.4]">{place.name}</strong>
                {note}.
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="course-title" className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="course-title" className={bandTitle}>
          느긋하게 도는 코스 네 가지
        </h2>
        <Facts line="border-night" items={COURSES.map((c) => [c.name, `${c.stops.map(nameOf).join(', ')}.`])} />
        <p className={`${body} max-w-[44em]`}>
          코스 없이 자유롭게 날아도 됩니다. 지도에서 명소를 고르면 바로 그 동네로 갑니다. 낮게 내려가면 간판과 걷는 사람이 보이고, 높이 오르면 한강과 산이 한눈에 들어옵니다.
        </p>
      </section>

      <section aria-labelledby="drone-title" className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,7vw,104px)]`}>
        <h2 id="drone-title" className={bandTitle}>
          하늘에 나타나는 드론
        </h2>
        <Facts
          line="border-night"
          items={[
            ['레이싱 드론', '탄소판 뼈대가 드러난 날렵한 기체입니다. 떼를 지어 맴돌다가 가장 자주 들이받으러 옵니다.'],
            ['날개형 드론', '꼬리 없는 삼각 날개로 커다란 8자를 그리고 탄을 두 발씩 쏩니다.'],
            ['방제 드론', '프로펠러 여섯 개로 물통을 나르며 느린 탄을 넓게 흩뿌립니다.'],
            ['촬영 드론', '카메라를 겨누고 딱 멈췄다가 쏜살같이 자리를 옮겨 연달아 쏩니다.'],
            ['기둥 드론', '위아래 날개가 거꾸로 돌며 나사처럼 솟았다 가라앉습니다.'],
            ['헬기형 드론', '큰 날개를 기울여 앞을 가로지르며 다섯 발을 잇달아 쏩니다.'],
            ['틸트로터 드론', '프로펠러를 세워 떠 있다가 앞으로 눕혀 반대쪽으로 내달립니다.'],
            ['택배 드론', '프로펠러 여덟 개로 상자를 나릅니다. 느리지만 튼튼하고 큰 탄을 쏩니다.'],
            ['행렬 드론', '앞장선 기체를 작은 기체 여덟 대가 줄지어 따릅니다. 맞을수록 줄이 짧아집니다.'],
            ['모함 드론', '덕트 여섯 개로 뜨는 대장입니다. 호위 넷을 먼저 떨어뜨려야 불이 통합니다.']
          ]}
        />
        <p className={`${body} max-w-[44em]`}>
          단계에 도전할 때는 모함과 호위 말고는 누구나 들이받으러 올 수 있습니다. 드론 둘레에 빨간 원이 줄어들면 크게 돌거나 오르내려 비키세요. 느긋한 여행 중에도 가끔 드론이 나타나며, 조용히 둘러보고 싶으면 시작 화면에서 끌 수 있습니다.
        </p>
      </section>

      <section aria-labelledby="made-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="made-title" className={bandTitle}>
            이렇게 만들었습니다
          </h2>
          <div className="grid gap-x-[clamp(28px,4vw,72px)] gap-y-9 lg:grid-cols-3">
            {[
              ['실제 지도', '건물 윤곽, 길, 한강, 산의 높이와 가게 위치를 공개 지도 자료에서 가져왔습니다. 높이 자료가 있는 건물은 일곱 채 중 한 채쯤이고, 나머지는 주변 건물과 넓이를 보고 짐작했습니다.'],
              ['가게와 거리', '간판 9만여 개를 실제 가게 자리에 달고, 상호 대신 업종만 적었습니다. 자료가 오래되어 지금과 다른 곳도 있습니다. 차와 사람, 나무는 길을 따라 지어냈습니다.'],
              ['낮과 밤', '명소 13곳과 나래, 드론, 자동차는 Blender로 만들고 Three.js로 움직입니다. 창문 불빛, 가로등, 노을은 시각에 맞춰 브라우저가 그 자리에서 계산합니다.']
            ].map(([name, text]) => (
              <div key={name} className="flex flex-col gap-2">
                <h3 className={itemTitle}>{name}</h3>
                <p className={body}>{text}</p>
              </div>
            ))}
          </div>
          <p className="max-w-[52em] text-[15px] leading-[1.75]">
            유튜브 채널 에용의{' '}
            <a href="https://www.youtube.com/watch?v=2oPLmp9irWE" {...out}>
              영상
            </a>
            에 나온 게임 “달포항”의 밝은 색감과 하늘을 나는 느낌을 참고했습니다. 지도 자료 ©{' '}
            <a href="https://www.openstreetmap.org/copyright" {...out}>
              OpenStreetMap 기여자
            </a>
            ,{' '}
            <a href="https://overturemaps.org" {...out}>
              Overture Maps Foundation
            </a>{' '}
            (ODbL, CDLA Permissive 2.0). 지형 자료{' '}
            <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" {...out}>
              Terrain Tiles
            </a>
            . 서울시나 각 명소가 만든 게임이 아닙니다.
          </p>
          <Link to="/services" className={textLink}>
            서비스 모두 보기
          </Link>
        </div>
      </section>
    </main>
  )
}
