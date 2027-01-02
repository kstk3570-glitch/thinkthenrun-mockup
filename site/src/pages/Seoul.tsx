import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, textLink, wrap } from '../components/ui'
import { organization, webPage, website } from '../lib/structured-data'
import { COURSES, PLACES } from '../seoul/places'
import SkyScreen from '../seoul/SkyScreen'

const TITLE = '서울 하늘 여행 | ThinkThenRun'
const DESCRIPTION = '거대한 날개 생물 나래를 타고 실제 지도로 만든 3D 서울을 내려다보며 여행하는 게임. 낮과 밤의 도시를 브라우저에서 바로 날아다닐 수 있습니다.'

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
        imageAlt="거대한 날개 생물 나래를 타고 서울 위를 나는 게임 화면"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/seoul', TITLE, DESCRIPTION), organization] }}
      />
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-3 py-[clamp(24px,3vw,44px)]`}>
        <h1 className={bandTitle}>서울 하늘 여행</h1>
        <p className="max-w-[28em] pb-1 text-[17px] leading-[1.6]">건물 48만 채가 실제 자리에 선 서울을 거대한 날개 생물 나래를 타고 내려다봅니다.</p>
      </div>
      <SkyScreen />

      <section aria-labelledby="course-title" className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="course-title" className={bandTitle}>
          여행 코스 네 가지
        </h2>
        <Facts line="border-night" items={COURSES.map((c) => [c.name, `${c.stops.map(nameOf).join(', ')}.`])} />
        <p className={`${body} max-w-[44em]`}>
          코스 없이 자유롭게 날아도 됩니다. 지도에서 명소를 고르면 바로 그 동네로 갑니다. 낮게 내려가면 간판과 걷는 사람이 보이고, 높이 오르면 한강과 산이 한눈에 들어옵니다.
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
              ['낮과 밤', '명소 13곳과 나래, 자동차는 Blender로 만들고 Three.js로 움직입니다. 창문 불빛, 가로등, 노을은 시각에 맞춰 브라우저가 그 자리에서 계산합니다.']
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
