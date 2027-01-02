import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, textLink, wrap } from '../components/ui'
import { organization, webPage, website } from '../lib/structured-data'
import { CARS, COURSES } from '../race/cars'
import RaceScreen from '../race/RaceScreen'

const TITLE = '너울 레이스 | ThinkThenRun'
const DESCRIPTION = '지어낸 바닷가 도시 너울시를 달리는 3D 자동차 경주 게임. 다섯 대와 겨루고 조개를 모아 새 차를 삽니다. 브라우저에서 바로 합니다.'

export default function Race() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/race.jpg"
        imageAlt="노을 진 바닷가 도시에서 자동차들이 경주하는 게임 화면"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/race', TITLE, DESCRIPTION), organization] }}
      />
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-3 py-[clamp(24px,3vw,44px)]`}>
        <h1 className={bandTitle}>너울 레이스</h1>
        <p className="max-w-[28em] pb-1 text-[17px] leading-[1.6]">바닷가 도시 너울시를 마음껏 달리고, 다섯 대와 겨루고, 모은 조개로 새 차를 삽니다.</p>
      </div>
      <RaceScreen />

      <section aria-labelledby="course-title" className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="course-title" className={bandTitle}>
          경주 코스 네 가지
        </h2>
        <Facts line="border-night" items={COURSES.map((c) => [c.name, `${c.note}. 1등은 조개 ${c.prize.toLocaleString('ko-KR')}개를 받습니다.`])} />
        <p className={`${body} max-w-[44em]`}>
          경주가 부담스러우면 자유 주행으로 시작하세요. 길에 놓인 조개를 줍고, 바람문을 빠르게 지나고, 노란 발판에서 뛰어오르면 조개가 쌓입니다. 드리프트를 하면 부스터가 빨리 찹니다.
        </p>
      </section>

      <section aria-labelledby="car-title" className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,7vw,104px)]`}>
        <h2 id="car-title" className={bandTitle}>
          탈 수 있는 차 일곱 대
        </h2>
        <Facts line="border-night" items={CARS.map((c) => [c.name, `${c.note}${c.price ? ` 조개 ${c.price.toLocaleString('ko-KR')}개.` : ''}`])} />
      </section>

      <section aria-labelledby="made-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="made-title" className={bandTitle}>
            이렇게 만들었습니다
          </h2>
          <div className="grid gap-x-[clamp(28px,4vw,72px)] gap-y-9 lg:grid-cols-3">
            {[
              ['새로 지은 도시', '너울시는 실제로 없는 섬입니다. 해안선과 언덕, 길은 직접 그렸고 건물 창문, 바다, 하늘은 브라우저가 그 자리에서 계산합니다.'],
              ['새로 그린 차', '차 일곱 대와 길에 다니는 차는 Blender로 직접 모양을 잡았습니다. 실제 자동차나 다른 게임의 차를 본뜨지 않았습니다.'],
              ['같은 규칙으로 겨루기', '상대 차도 같은 힘과 타이어로 달립니다. 다만 거리가 많이 벌어지면 조금 기다리거나 서둘러 끝까지 겨루게 했습니다.']
            ].map(([name, text]) => (
              <div key={name} className="flex flex-col gap-2">
                <h3 className={itemTitle}>{name}</h3>
                <p className={body}>{text}</p>
              </div>
            ))}
          </div>
          <Link to="/services" className={textLink}>
            서비스 모두 보기
          </Link>
        </div>
      </section>
    </main>
  )
}
