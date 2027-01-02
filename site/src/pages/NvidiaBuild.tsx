import PageMeta from '../components/PageMeta'
import ToolsTabs from '../components/ToolsTabs'
import { Facts, bandTitle, body, itemTitle, pageMain, pageTitle, textLink, wrap } from '../components/ui'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = 'NVIDIA Build 바로 가기 | ThinkThenRun'
const DESCRIPTION = '여러 AI 모델을 브라우저에서 써 보고 API로 연결하는 build.nvidia.com으로 가는 페이지입니다. 메뉴마다 무엇이 있는지와 시작하기 전에 알아 둘 것을 정리했습니다.'
const SITE = 'https://build.nvidia.com'
/** 메뉴와 이용 조건을 확인한 날 */
const CHECKED = '2027년 1월 2일'

// NVIDIA가 다른 사이트 안에 띄우는 것을 막아 두어(frame-ancestors) iframe 대신 새 창으로 엽니다.
const MENUS = [
  { name: 'Models', path: '/models', when: 'AI 모델을 써 보고 싶을 때', what: '여러 회사의 모델이 모여 있습니다. 설명을 읽고, 시험해 볼 모델을 고릅니다.' },
  { name: 'Agentic Tools', path: '/agentic-tools', when: 'AI 에이전트에게 일하는 법을 알려 줄 때', what: 'NVIDIA가 공식으로 내놓은 Skill과 플러그인 모음입니다.' },
  { name: 'Blueprints', path: '/blueprints', when: 'AI 서비스를 처음부터 만들 때', what: '작업 흐름과 예제 코드를 묶은 본보기입니다.' },
  { name: 'Playbooks', path: '/playbooks', when: '내 NVIDIA 장비에서 AI를 돌릴 때', what: 'RTX, DGX Spark 같은 장비별로 따라 하는 안내서입니다.' }
]

export default function NvidiaBuild() {
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun NVIDIA Build 바로 가기"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/ai-guide/nvidia-build', TITLE, DESCRIPTION), organization] }}
      />

      <div className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-col gap-6 pb-[clamp(40px,5vw,72px)] pt-[clamp(24px,3vw,40px)]`}>
          <ToolsTabs />
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h1 className={pageTitle}>NVIDIA Build</h1>
            <p className="max-w-[24em] pb-2 text-[clamp(18px,1.5vw,21px)] leading-[1.6]">
              여러 AI 모델을 브라우저에서 써 보고, 내 프로그램에 연결할 수 있는 NVIDIA의 개발자 사이트입니다.
            </p>
          </div>
          <a
            href={`${SITE}/`}
            target="_blank"
            rel="noreferrer"
            className="group mt-2 flex min-h-[clamp(240px,28vw,400px)] flex-col justify-between gap-10 bg-night p-[clamp(24px,4vw,56px)] text-white"
          >
            <span className="text-[clamp(30px,6.6vw,96px)] font-extrabold leading-[1.1] tracking-[-0.04em]">build.nvidia.com</span>
            <span className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
              <span className="text-[17px] leading-[1.65] text-[#D5D8E2]">NVIDIA 공식 사이트의 메인 화면이 새 창에서 열립니다. 영어로 되어 있습니다.</span>
              <span className="inline-flex min-h-[60px] items-center bg-white px-8 text-[19px] font-extrabold text-night group-hover:bg-[#FFC21A]">
                메인 화면 열기
              </span>
            </span>
          </a>
        </div>
      </div>

      <section aria-labelledby="menu-title">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="menu-title" className={bandTitle}>찾는 것이 있다면 바로 가세요</h2>
          <ul className="border-b-2 border-night">
            {MENUS.map((menu) => (
              <li key={menu.name} className="grid gap-x-10 gap-y-2 border-t-2 border-night py-7 md:grid-cols-[4fr_5fr_5fr_100px] md:items-baseline">
                <h3 className={itemTitle}>{menu.name}</h3>
                <p className="text-[19px] font-bold leading-[1.5]">{menu.when}</p>
                <p className={`${body} text-[#444855]`}>{menu.what}</p>
                <a href={SITE + menu.path} target="_blank" rel="noreferrer" aria-label={`NVIDIA Build의 ${menu.name} 새 창에서 열기`} className={textLink}>
                  열기
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="before-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="before-title" className={bandTitle}>시작하기 전에 알아 두세요</h2>
          <Facts
            line="border-night"
            items={[
              ['둘러보기는 그냥', '메인 화면과 모델 목록은 로그인하지 않아도 볼 수 있습니다.'],
              ['무료는 시험용', 'NVIDIA 개발자 프로그램 회원은 시험 제작용으로 API를 무료로 씁니다.'],
              ['실제 서비스는 유료', '운영하는 서비스에 쓰려면 NVIDIA AI Enterprise 라이선스가 필요합니다.'],
              ['비밀은 넣지 않기', 'API 키는 공개된 코드에 적지 말고, 시험할 때 개인정보나 회사 자료를 넣지 마세요.']
            ]}
          />
          <div className="flex flex-col items-start gap-2">
            <a href="https://docs.api.nvidia.com/nim/docs/product" target="_blank" rel="noreferrer" className={textLink}>
              NVIDIA의 이용 조건 안내 읽기(영어)
            </a>
            <p className="max-w-[52em] text-[15px] leading-[1.6] text-[#565B69]">
              {CHECKED}에 확인한 내용입니다. ThinkThenRun은 NVIDIA와 제휴하지 않은 개인 사이트이고, 이 페이지는 안내와 링크만 제공합니다.
              NVIDIA는 NVIDIA Corporation의 상표입니다.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
