import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, textLink, wrap } from '../components/ui'
import GameScreen from '../game/GameScreen'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '보라매 하원길 | ThinkThenRun'
const DESCRIPTION = '보라매 현대아파트를 나서 학교, 병원, 지하철역 가운데 고른 곳에 들러 아이를 데려오는 3D 데모게임. 브라우저에서 바로 할 수 있습니다.'

const link = 'font-bold underline underline-offset-4 hover:text-magenta-deep'
const out = { target: '_blank', rel: 'noreferrer', className: link } as const

export default function Boramae() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/boramae.jpg"
        imageAlt="눈 내린 보라매 동네 데모게임 화면"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/services/boramae', TITLE, DESCRIPTION), organization] }}
      />
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-3 py-[clamp(24px,3vw,44px)]`}>
        <h1 className={bandTitle}>보라매 하원길</h1>
        <p className="max-w-[28em] pb-1 text-[17px] leading-[1.6]">실제 지도로 만든 눈 내린 보라매공원과 동네에서 하는 데모게임입니다. 이야기와 인물은 모두 지어냈습니다.</p>
      </div>
      <GameScreen />

      <section aria-labelledby="how-title" className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="how-title" className={bandTitle}>
          집에서 나와 집으로 돌아옵니다
        </h2>
        <Facts
          line="border-night"
          items={[
            ['들를 곳 17곳', '학교, 병원, 약국, 지하철역, 소방서 등에서 네 곳까지 고릅니다. 하루는 마지막 곳에서 기다립니다.'],
            ['제설 로봇', '머리를 맞히면 빨리 멈춥니다. 빨간 통은 터집니다.'],
            ['장애물 쏘아 치우기', '눈사람, 눈 벽, 얼음, 쓰러진 나무, 택배 더미, 세워 둔 차까지 쏘면 부서지고 길이 열립니다.'],
            ['달리는 무인차', '자율주행차가 차도를 달립니다. 빨간 불이 깜박이는 차는 고장 나서 서지 않으니 피하거나 쏘아 멈춥니다.'],
            ['걸어 다니는 사람들', '동네 사람들이 길을 걷다가 총소리에 놀라 피합니다. 사람을 겨누면 총이 나가지 않습니다.'],
            ['공원을 지나는 길', '연못 쪽 길은 정전이라 열화상 안경이 필요합니다. 잔디광장에서는 대형 제설차가 돌진합니다.'],
            ['돌아오는 길', '하루를 만나면 총을 내려놓습니다. 함께 걸어 1층 집 문 앞까지 갑니다.']
          ]}
        />
        <p className={`${body} max-w-[44em]`}>
          눈덩이를 맞으면 체온이 내려가고, 화로 옆이나 숨은 자리에서 다시 올라갑니다. 집에 도착하면 로봇 없이 하루와 동네를 산책할 수 있습니다.
        </p>
      </section>

      <section aria-labelledby="made-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="made-title" className={bandTitle}>
            이렇게 만들었습니다
          </h2>
          <div className="grid gap-x-[clamp(28px,4vw,72px)] gap-y-9 lg:grid-cols-3">
            {[
              ['진짜 동네 지도', '보라매공원을 가운데 둔 가로세로 1km의 길, 연못, 건물 950채를 지도 자료에서 가져와 1:1 크기로 놓았습니다. 나무는 위성으로 잰 높이 자료를 따랐습니다. 건물 겉모습과 가로등 자리, 높이 자료가 없는 건물은 짐작으로 채웠습니다.'],
              ['Blender로 만든 모델', '아파트 1층과 동네 건물, 로봇, 비행기 6대, 팔각정, 자동차, 장애물 9가지, 사람들을 Blender에서 모양을 만들고 그늘을 구워 넣었습니다. 실제 에어파크에 전시된 기종을 골랐지만 세부는 단순합니다.'],
              ['Three.js로 움직이는 게임', '걷기, 사격, 로봇과 무인차의 판단, 행인의 걸음, 눈과 불빛을 브라우저가 그 자리에서 계산합니다. 효과음도 파일 없이 만들어 냅니다.']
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
            (ODbL), 나무 높이{' '}
            <a href="https://registry.opendata.aws/dataforgood-fb-forests/" {...out}>
              Meta·World Resources Institute
            </a>{' '}
            (CC BY 4.0). 행인의 얼굴과 몸, 옷은{' '}
            <a href="http://www.makehumancommunity.org" {...out}>
              MakeHuman
            </a>
            의 공개 자료(CC0)로 만든 가상의 인물입니다. 아파트 1층 안쪽, 건물 입구와 가게 간판, 돌봄교실은 지어낸 모습입니다. 나오는 아파트, 병원, 학교, 기관이 만들거나 참여한 게임이
            아닙니다.
          </p>
          <Link to="/services" className={textLink}>
            서비스 모두 보기
          </Link>
        </div>
      </section>
    </main>
  )
}
