import { useState, type FormEvent } from 'react'
import FactoryTabs from '../components/FactoryTabs'
import OrderPanel from '../components/OrderPanel'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, labTitle, pageMain, pageTitle, wrap } from '../components/ui'
import { catalog, categories, hoursText, inputsOf, priceText, products, won, type Product } from '../lib/catalog'
import { pickProduct } from '../lib/order'
import { ORGANIZATION_ID, SITE_URL, organization, webPage, website } from '../lib/structured-data'

const TITLE = '상품 카탈로그 | ThinkThenRun'
const DESCRIPTION = '초대장, 3D 모션, 페이지, 웹 게임, 글. 1인 소프트웨어 공장에서 만들 수 있는 것을 사람과 AI 에이전트가 함께 읽는 스펙으로 적고, 직접 또는 AI가 주문해 데모로 결제해 봅니다. 가격은 예시입니다.'

const file = (name: string) => import.meta.env.BASE_URL + name
const inline = 'font-bold underline underline-offset-4 hover:text-magenta-deep'

const EXAMPLES = [
  ['초대 카드', '토요일 2시 가평에서 가족 4명 캠핑 초대 카드'],
  ['게임 기능', '내 웹 게임에 빠르게 달리기 기능을 더해 줘'],
  ['소개 페이지', '주말 수업을 여는 동네 목공방 소개 페이지']
]

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-extrabold">{title}</h4>
      <ul className="mt-1.5 list-disc pl-5 leading-[1.65]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

type Order = { id: string; key: number; line?: string; agent?: boolean }

function Row({ product, order, onToggle }: { product: Product; order: Order | null; onToggle: () => void }) {
  const meta = product.metadata
  return (
    <article id={product.id} className="grid scroll-mt-20 gap-x-12 gap-y-4 border-t-2 border-night py-8 lg:grid-cols-[4fr_7fr]">
      <div className="flex flex-col gap-1.5">
        <h3 className={itemTitle}>{product.title}</h3>
        <p className="text-[19px] font-bold tabular-nums">예시 가격 {priceText(product)}</p>
        <p className="text-[#565B69]">
          예시 기간 {hoursText(product)}, 수정 {meta.revisions_included}번
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <p className="text-lg leading-[1.7] text-[#30333D]">{product.description.plain}</p>
        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-[17px] font-bold underline underline-offset-4 hover:text-magenta-deep">
            <span className="group-open:hidden">상세 스펙 펼치기</span>
            <span className="hidden group-open:inline">상세 스펙 접기</span>
          </summary>
          <div className="mt-3 flex flex-col gap-7 bg-fog p-[clamp(18px,2.4vw,32px)] text-[17px]">
            <div>
              <h4 className="font-extrabold">입력할 것</h4>
              <dl className="mt-1.5">
                {inputsOf(product).map((field) => (
                  <div key={field.key} className="grid gap-x-6 border-t border-[#A9AEBC] py-2.5 sm:grid-cols-[220px_1fr]">
                    <dt className="font-bold">
                      {field.title} <span className="font-normal text-[#565B69]">{field.required ? '필수' : '선택'}</span>
                    </dt>
                    <dd className="leading-[1.6]">{field.enum ? field.enum.join(', ') : `예: ${field.examples[0]}`}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <List title="받는 것" items={meta.deliverables} />
              <List title="합격 기준" items={meta.acceptance_criteria} />
              <List title="들어 있지 않은 것" items={meta.not_included} />
              <List title="환불 (예시)" items={meta.refund_policy} />
            </div>
            {product.variants.length > 1 && (
              <List title="고를 수 있는 것 (예시 가격)" items={product.variants.map((variant) => `${variant.title} ${won(variant.price.amount)}`)} />
            )}
            <p className="bg-[#FFC21A] px-4 py-3 leading-[1.6]">
              <strong>사람 확인.</strong> {meta.human_review.checks}
            </p>
          </div>
        </details>
        <button
          type="button"
          aria-expanded={!!order}
          onClick={onToggle}
          className="min-h-[52px] self-start bg-night px-6 text-[17px] font-bold text-white hover:bg-[#30333D]"
        >
          {order ? '주문 칸 닫기' : '주문하기 (데모)'}
        </button>
      </div>
      {order && (
        <div className="lg:col-span-2">
          <OrderPanel key={order.key} product={product} line={order.line} agent={order.agent} />
        </div>
      )}
    </article>
  )
}

/** 한 줄을 읽고 맞는 상품을 골라 그 상품의 주문 칸을 엽니다. */
function AgentPick({ onPick }: { onPick: (id: string, line: string) => void }) {
  const [line, setLine] = useState(EXAMPLES[0][1])
  const [lost, setLost] = useState(false)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const pick = line.trim() ? pickProduct(line) : null
    setLost(!pick)
    if (pick) onPick(pick.product.id, line.trim())
  }
  return (
    <section aria-labelledby="pick-title" className="bg-[#4CC3F5]">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-end gap-x-14 gap-y-6 py-[clamp(36px,4.5vw,64px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="flex flex-col gap-2">
          <h2 id="pick-title" className={labTitle}>
            내 AI에게 골라 달라고 하기
          </h2>
          <p className={body}>한 줄을 적으면 맞는 상품을 찾아 주문 칸을 엽니다. 아래에서 직접 골라도 됩니다.</p>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="pick-line" className="text-[17px] font-bold">
            시킬 일
          </label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            <input
              id="pick-line"
              value={line}
              maxLength={120}
              onChange={(event) => {
                setLine(event.target.value)
                setLost(false)
              }}
              className="min-h-[52px] min-w-0 flex-[1_1_260px] border-2 border-night bg-white px-4 text-[17px]"
            />
            <button type="submit" className="min-h-[52px] bg-night px-6 text-[17px] font-bold text-white hover:bg-[#30333D]">
              상품 찾기
            </button>
          </div>
          <div className="flex flex-wrap gap-x-5">
            {EXAMPLES.map(([name, text]) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setLine(text)
                  setLost(false)
                }}
                className="min-h-11 text-[17px] font-bold underline underline-offset-4 hover:text-white"
              >
                {name} 예시
              </button>
            ))}
          </div>
          {lost && (
            <p role="alert" className="mt-2 bg-[#FFC21A] px-4 py-3 font-bold">
              맞는 상품을 찾지 못했습니다. 짐작해서 주문하지 않습니다. 아래에서 직접 골라 주세요.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

function Rules() {
  return (
    <section aria-labelledby="rule-title" className="bg-fog">
      <div className={`${wrap} flex flex-col gap-[clamp(32px,4vw,52px)] py-[clamp(64px,8vw,112px)]`}>
        <div className="flex flex-col gap-4">
          <h2 id="rule-title" className={labTitle}>
            AI에게 지갑을 통째로 맡기지 않는 법
          </h2>
          <p className={`${body} max-w-[42em]`}>
            에이전트 결제 규격{' '}
            <a href="https://ap2-protocol.org/ap2/specification/" target="_blank" rel="noreferrer" className={inline}>
              AP2
            </a>
            의 순서와 이름을 빌려 만든 체험입니다. 실제 규격에서는 허락과 결제마다 전자서명이 붙지만, 여기에는 서명이 없습니다.
          </p>
        </div>
        <Facts
          line="border-night"
          items={[
            ['허락이 먼저', '얼마까지, 누구에게, 언제까지인지 사람이 먼저 정합니다.'],
            ['넘으면 멈춤', '한도를 1원이라도 넘으면 AI가 스스로 결제하지 않습니다.'],
            ['남는 기록', '누가 시켰고, 누가 승인했고, 무엇을 받기로 했는지 영수증에 남습니다.'],
            ['이 화면의 AI', '대화는 정해 둔 규칙으로 만듭니다. 적은 글은 밖으로 나가지 않습니다.']
          ]}
        />
      </div>
    </section>
  )
}

function AgentView() {
  const [id, setId] = useState(products[0].id)
  const product = products.find((item) => item.id === id) ?? products[0]
  return (
    <section id="agent" aria-labelledby="agent-title" className="scroll-mt-14 bg-night text-white">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-9 py-[clamp(64px,8vw,120px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="flex flex-col gap-6">
          <h2 id="agent-title" className={bandTitle}>
            에이전트는 이렇게 읽습니다
          </h2>
          <p className={`${body} text-[#D5D8E2]`}>
            위의 상품과 같은 내용입니다. 무엇을 넣어야 하는지는 JSON Schema로, 무엇이 되면 끝인지는 합격 기준으로 적어서 AI가 짐작하지 않고 주문서를 쓸 수 있습니다.
          </p>
          <ul>
            {[
              ['services/factory/catalog.json', '상품 전체. 상품과 가격의 이름은 공개 상거래 규격 UCP를 따랐습니다.'],
              ['services/factory/catalog.md', '같은 내용을 글로 적은 것'],
              ['llms.txt', '이 사이트에 무엇이 있는지 알려 주는 안내']
            ].map(([name, about]) => (
              <li key={name} className="border-t border-white/40 py-3.5">
                <a href={file(name)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[19px] font-extrabold underline underline-offset-4 hover:text-[#FF8CC0]">
                  {name.split('/').pop()}
                </a>
                <p className="leading-[1.6] text-[#D5D8E2]">{about}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="agent-product" className="font-bold">
            상품 고르기
          </label>
          <select id="agent-product" value={id} onChange={(event) => setId(event.target.value)} className="min-h-[52px] w-full border-2 border-white bg-night px-4 text-[17px] font-bold">
            {products.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          <pre tabIndex={0} aria-label={`${product.title}의 JSON`} className="h-[clamp(380px,44vw,560px)] overflow-auto bg-[#252833] p-5 text-[15px] leading-[1.6] text-[#E8EAEF]">
            <code>{JSON.stringify({ demo: catalog.demo, ordering_enabled: catalog.ordering_enabled, product }, null, 2)}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}

export default function Products() {
  const [order, setOrder] = useState<Order | null>(null)
  const pick = (id: string, line: string) => {
    setOrder({ id, line, agent: true, key: Date.now() })
    // 주문 칸이 열린 뒤에 그 상품으로 내려갑니다.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }
  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/factory.png"
        imageAlt="THINK 글자가 기계와 사람의 확인을 거쳐 자동차와 초대장이 되어 나오는 3D 공장"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            webPage('/services/factory/products', TITLE, DESCRIPTION),
            organization,
            {
              // 예시 가격이 검색에 실제 가격으로 나오지 않게 Offer와 price를 적지 않습니다.
              '@type': 'ItemList',
              '@id': `${SITE_URL}/services/factory/products#list`,
              name: '만들 수 있는 것',
              numberOfItems: products.length,
              itemListElement: products.map((product, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                  '@type': 'Service',
                  name: product.title,
                  description: product.description.plain,
                  category: product.categories[0].value,
                  url: product.url,
                  provider: { '@id': ORGANIZATION_ID }
                }
              }))
            }
          ]
        }}
      />
      <FactoryTabs />
      <div className="bg-[#FF8CC0]">
        <div className={`${wrap} flex flex-col gap-8 pb-[clamp(36px,4vw,56px)] pt-[clamp(40px,5vw,72px)]`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h1 className={pageTitle}>상품 카탈로그</h1>
            <p className="max-w-[25em] pb-2 text-[clamp(18px,1.5vw,21px)] font-bold leading-[1.6]">
              공장에서 만들 수 있는 것을 종류별로 적었습니다. 사람과 AI 에이전트가 같은 스펙을 읽습니다.
            </p>
          </div>
          <nav aria-label="상품 종류" className="flex flex-wrap gap-x-7 gap-y-1">
            {categories.map(({ id, name }) => (
              <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-[clamp(20px,2vw,26px)] font-extrabold underline underline-offset-[6px] hover:text-white">
                {name}
              </a>
            ))}
            <a href="#agent" className="inline-flex min-h-11 items-center text-[clamp(20px,2vw,26px)] font-extrabold underline underline-offset-[6px] hover:text-white">
              에이전트용 파일
            </a>
          </nav>
        </div>
      </div>
      <p className="bg-[#FFC21A]">
        <span className={`${wrap} block py-4 text-[17px] font-bold leading-[1.6]`}>
          체험용 카탈로그입니다. 가격, 기간, 수정과 환불 조건은 모두 예시이고 결제는 데모입니다. 이 사이트의 다른 서비스와는 이어져 있지 않습니다.
        </span>
      </p>
      <AgentPick onPick={pick} />
      {categories.map(({ id, name, description }) => (
        <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-14">
          <div className={`${wrap} pt-[clamp(56px,7vw,96px)] last:pb-4`}>
            <div className="mb-7 flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <h2 id={`${id}-title`} className={bandTitle}>
                {name}
              </h2>
              <p className="text-[19px] text-[#444855]">{description}</p>
            </div>
            {products
              .filter((product) => product.metadata.category_id === id)
              .map((product) => (
                <Row
                  key={product.id}
                  product={product}
                  order={order?.id === product.id ? order : null}
                  onToggle={() => setOrder(order?.id === product.id ? null : { id: product.id, key: Date.now() })}
                />
              ))}
          </div>
        </section>
      ))}
      <div className="h-[clamp(40px,5vw,72px)]" />
      <Rules />
      <AgentView />
    </main>
  )
}
