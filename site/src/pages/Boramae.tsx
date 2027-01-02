import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, textLink, wrap } from '../components/ui'
import GameScreen from '../game/GameScreen'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '보라매 하원길 | ThinkThenRun'
const DESCRIPTION = '눈 내린 보라매공원을 건너 돌봄교실로 아이를 데리러 가는 3D 데모게임. 브라우저에서 바로 할 수 있습니다.'

const link = 'font-bold underline underline-offset-4 hover:text-magenta-deep'
const out = { target: '_blank', rel: 'noreferrer', className: link } as const

export default function Boramae() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/boramae.jpg"
        imageAlt="눈 내린 보라매공원 데모게임 화면"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/boramae', TITLE, DESCRIPTION), organization] }}
      />
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-3 py-[clamp(24px,3vw,44px)]`}>
        <h1 className={bandTitle}>보라매 하원길</h1>
        <p className="max-w-[28em] pb-1 text-[17px] leading-[1.6]">실제 지도로 만든 눈 내린 보라매공원에서 하는 데모게임입니다. 이야기와 인물은 모두 지어냈습니다.</p>
      </div>
      <GameScreen />

      <section aria-labelledby="how-title" className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="how-title" className={bandTitle}>
          돌봄교실까지 네 구간
        </h2>
        <Facts
          line="border-night"
          items={[
            ['연못 길', '제설 로봇은 머리를 맞히면 빨리 멈춥니다. 빨간 통은 터집니다.'],
            ['정전된 길', '불이 꺼졌습니다. 열화상 안경을 쓰면 로봇만 밝게 보입니다.'],
            ['잔디광장', '대형 제설차가 돌진합니다. 경광등과 뒤쪽 송풍기가 약점입니다.'],
            ['에어파크', '전시 비행기 사이를 지나면 돌봄교실 불빛이 보입니다.']
          ]}
        />
        <p className={`${body} max-w-[44em]`}>
          눈덩이를 맞으면 체온이 내려가고, 화로 옆이나 숨은 자리에서 다시 올라갑니다. 다 깨면 총과 로봇 없이 하루와 공원을 산책할 수 있습니다.
        </p>
      </section>

      <section aria-labelledby="made-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="made-title" className={bandTitle}>
            이렇게 만들었습니다
          </h2>
          <div className="grid gap-x-[clamp(28px,4vw,72px)] gap-y-9 lg:grid-cols-3">
            {[
              ['진짜 공원 지도', '산책로, 연못, 잔디광장, 에어파크와 주변 건물의 위치를 지도 자료에서 가져와 1:1 크기로 놓았습니다. 나무와 가로등 자리, 높이 자료가 없는 건물은 짐작으로 채웠습니다.'],
              ['Blender로 만든 모델', '로봇, 소총, 비행기 6대, 팔각정, 돌봄교실, 아이들을 Blender에서 모양을 만들고 그늘을 구워 넣었습니다. 실제 에어파크에 전시된 기종을 골랐지만 세부는 단순합니다.'],
              ['Three.js로 움직이는 게임', '걷기, 사격, 로봇의 판단, 눈과 불빛을 브라우저가 그 자리에서 계산합니다. 효과음도 파일 없이 만들어 냅니다.']
            ].map(([name, text]) => (
              <div key={name} className="flex flex-col gap-2">
                <h3 className={itemTitle}>{name}</h3>
                <p className={body}>{text}</p>
              </div>
            ))}
          </div>
          <p className="max-w-[52em] text-[15px] leading-[1.75]">
            유튜브 채널 제이너구리의{' '}
            <a href="https://www.youtube.com/watch?v=olo2aWAXQPs" {...out}>
              영상
            </a>
            에 나온 데모게임 “콜 오브 돌봄”에서 착안했습니다. 지도 자료 ©{' '}
            <a href="https://www.openstreetmap.org/copyright" {...out}>
              OpenStreetMap 기여자
            </a>
            ,{' '}
            <a href="https://overturemaps.org" {...out}>
              Overture Maps Foundation
            </a>{' '}
            (ODbL). 돌봄교실은 실제 시설이 아니며, 보라매공원과 서울시가 만든 게임도 아닙니다.
          </p>
          <Link to="/services" className={textLink}>
            서비스 모두 보기
          </Link>
        </div>
      </section>
    </main>
  )
}
