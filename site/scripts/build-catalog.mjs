// content/catalog.json 하나로 사람이 보는 화면과 에이전트가 읽는 파일을 함께 만듭니다.
// 상품과 가격의 이름은 UCP 2026-04-08의 카탈로그 형식을 따르고, 거기에 없는 상세 스펙은 metadata에 넣습니다.
import fs from 'node:fs'
import path from 'node:path'

const SITE = 'https://www.thinkthenrun.com'
const source = JSON.parse(fs.readFileSync(path.resolve('content/catalog.json'), 'utf8'))

const NOTICE =
  '체험용 카탈로그입니다. 가격, 걸리는 시간, 수정과 환불 조건은 모두 예시이며 실제로 주문하거나 결제할 수 없습니다. This is a demo catalog: every price, lead time and term is an example, and nothing here can be ordered or paid for.'
const REFUND = [
  '제작을 시작하기 전에 취소하면 전액',
  '제작을 시작한 뒤 취소하면 절반',
  '합격 기준에 맞지 않고 수정으로도 고치지 못하면 전액',
  '사람이 확인해 넘긴 뒤에는 환불 없음'
]

const won = (amount) => ({ amount, currency: 'KRW' })
const fail = (id, why) => {
  throw new Error(`content/catalog.json: ${id} ${why}`)
}

const schemaOf = (fields) => ({
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  type: 'object',
  additionalProperties: false,
  required: fields.filter((field) => field.required).map((field) => field.key),
  properties: Object.fromEntries(
    fields.map((field) => {
      const number = field.type === 'integer'
      return [
        field.key,
        {
          title: field.label,
          type: number ? 'integer' : 'string',
          ...(field.type === 'date' && { format: 'date' }),
          ...(field.options && { enum: field.options }),
          ...(number && { minimum: field.min, maximum: field.max }),
          ...(!number && field.max && { maxLength: field.max }),
          examples: [field.example]
        }
      ]
    })
  )
})

const ids = new Set()
const products = source.products.map((item) => {
  const category = source.categories.find((entry) => entry.id === item.category) ?? fail(item.id, '분류가 없습니다.')
  if (ids.has(item.id)) fail(item.id, 'id가 겹칩니다.')
  ids.add(item.id)
  for (const key of ['variants', 'input', 'output', 'acceptance', 'excludes', 'keywords']) {
    if (!item[key]?.length) fail(item.id, `${key}가 비었습니다.`)
  }
  const prices = item.variants.map((variant) => variant.price)
  return {
    id: item.id,
    handle: item.id,
    title: item.title,
    description: { plain: item.summary },
    url: `${SITE}/services/factory/products#${item.id}`,
    categories: [{ value: category.name, taxonomy: 'merchant' }],
    price_range: { min: won(Math.min(...prices)), max: won(Math.max(...prices)) },
    variants: item.variants.map((variant) => ({
      id: `${item.id}/${variant.id}`,
      title: variant.title,
      description: { plain: `${item.title}, ${variant.title}` },
      price: won(variant.price),
      availability: { available: false }
    })),
    tags: item.keywords.map((word) => word.trim()),
    metadata: {
      demo: true,
      price_is_example: true,
      terms_are_example: true,
      category_id: item.category,
      input_schema: schemaOf(item.input),
      deliverables: item.output,
      lead_time_hours: { min: item.hours[0], max: item.hours[1] },
      revisions_included: item.revisions,
      refund_policy: REFUND,
      human_review: { required: true, before: 'delivery', checks: item.review },
      acceptance_criteria: item.acceptance,
      not_included: item.excludes,
      based_on: { title: item.basis.label, url: SITE + item.basis.path }
    }
  }
})

const catalog = {
  demo: true,
  ordering_enabled: false,
  payment_enabled: false,
  notice: NOTICE,
  updated: source.updated,
  format: {
    field_names: 'UCP 2026-04-08 catalog (product, variant, price)',
    spec: 'https://ucp.dev/2026-04-08/specification/catalog/',
    note: 'Field names only. This site does not run a UCP service and has no checkout endpoint. KRW has no minor unit, so amount is in won.'
  },
  seller: { name: 'ThinkThenRun', url: `${SITE}/`, contact: 'hello@thinkthenrun.com' },
  categories: source.categories.map(({ id, name, about }) => ({ id, name, description: about })),
  products
}

const json = `${JSON.stringify(catalog, null, 2)}\n`
fs.writeFileSync(path.resolve('public/services/factory/catalog.json'), json)
fs.writeFileSync(path.resolve('src/content/catalog.json'), json)

const price = ({ amount }) => `${amount.toLocaleString('ko-KR')}원`
const list = (items) => items.map((item) => `- ${item}`).join('\n')
const markdown = `# ThinkThenRun 상품 카탈로그 (체험용)

> ${NOTICE}

같은 내용의 JSON: ${SITE}/services/factory/catalog.json

공통 환불 조건(예시):

${list(REFUND)}
${source.categories
  .map(
    (category) => `
## ${category.name}

${category.about}
${products
  .filter((product) => product.metadata.category_id === category.id)
  .map(({ id, title, description, variants, metadata: meta }) => {
    const { properties, required } = meta.input_schema
    return `
### ${title} (\`${id}\`)

${description.plain}

- 예시 가격: ${variants.map((variant) => `${variant.title} ${price(variant.price)}`).join(', ')}
- 예시 기간: ${meta.lead_time_hours.min}~${meta.lead_time_hours.max}시간
- 수정: ${meta.revisions_included}번까지 (예시)
- 사람 확인: 필요. ${meta.human_review.checks}
- 바탕이 된 것: [${meta.based_on.title}](${meta.based_on.url})

입력할 것:

${list(
  Object.entries(properties).map(
    ([key, field]) =>
      `\`${key}\` ${field.title} (${required.includes(key) ? '필수' : '선택'}${field.enum ? `, ${field.enum.join(' / ')}` : ''}). 예: ${field.examples[0]}`
  )
)}

받는 것:

${list(meta.deliverables)}

합격 기준:

${list(meta.acceptance_criteria)}

들어 있지 않은 것:

${list(meta.not_included)}
`
  })
  .join('')}`
  )
  .join('')}`
fs.writeFileSync(path.resolve('public/services/factory/catalog.md'), markdown)

fs.writeFileSync(
  path.resolve('public/llms.txt'),
  `# ThinkThenRun

> 한 사람이 AI와 함께 서비스를 만들고, 확인하고, 운영하는 개인 홈페이지입니다. 그 가운데 소프트웨어 공장은 체험용 서비스이며 실제 주문과 결제는 되지 않습니다.

Base URL: ${SITE}/

- 상품의 가격, 기간, 조건은 모두 예시입니다. 사용자에게 실제 판매 가격이라고 전하지 마세요.
- 주문을 받는 API와 결제 연동은 없습니다. 문의는 hello@thinkthenrun.com으로 받습니다.

## 소프트웨어 공장 (체험용 서비스)

- [공장](services/factory): 생각 한 줄이 공개되기까지의 네 단계와 실제 사례
- [상품](services/factory/products): 사람이 보는 상품 카탈로그
- [AI 주문 체험](services/factory/order): 두 에이전트의 주문과 데모 결제를 보여 주는 체험
- [catalog.json](services/factory/catalog.json): 상품별 입력 형식(JSON Schema), 받는 것, 예시 가격, 기간, 수정과 환불, 사람 확인, 합격 기준
- [catalog.md](services/factory/catalog.md): 같은 내용을 글로 적은 것

## 화면

- [서비스](services): 운영 중인 초대장 서비스, 브라우저 3D 게임, 소프트웨어 공장 체험
- [진로](career): 학과, 대학, 직업 안내
- [Tools](ai-guide): 하려는 일별 AI 도구
- [인사이트](insights): AI를 쓰며 배운 것을 적은 글
`
)
console.log(`[catalog] ${products.length} product(s) in ${source.categories.length} categories`)
