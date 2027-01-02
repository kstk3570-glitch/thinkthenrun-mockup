// 카탈로그가 형식에 맞는지, AI 주문 체험이 한도를 넘겨 결제하지 않는지 확인합니다.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { build } from 'esbuild'

const out = await build({
  stdin: { contents: "export * from './src/lib/catalog'; export * from './src/lib/order'", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'esm', write: false
})
const { catalog, products, categories, pickProduct, needsHuman, cheaper, openingLines, closingLines, permit, inputsOf } = await import(
  `data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`
)

assert.equal(fs.readFileSync('public/services/factory/catalog.json', 'utf8').replace(/\r/g, ''), fs.readFileSync('src/content/catalog.json', 'utf8').replace(/\r/g, ''))
assert(catalog.demo && !catalog.ordering_enabled && !catalog.payment_enabled && /예시/.test(catalog.notice) && /example/.test(catalog.notice))
for (const category of categories) assert(products.some((product) => product.metadata.category_id === category.id), `${category.name}: 상품이 없습니다`)

const posts = fs.readdirSync('content/posts').map((file) => `/insights/${file.replace('.md', '')}`)
const paths = ['/', '/services', '/services/race', '/career', '/services/factory', ...posts]
for (const product of products) {
  const meta = product.metadata
  assert(meta.demo && meta.price_is_example && meta.terms_are_example && meta.human_review.required, product.id)
  assert(product.variants.every((variant) => variant.availability.available === false && Number.isInteger(variant.price.amount) && variant.price.currency === 'KRW'))
  assert(paths.includes(new URL(meta.based_on.url).pathname), `${product.id}: 바탕이 된 화면이 없습니다`)
  for (const field of inputsOf(product)) {
    const example = field.examples[0]
    if (field.enum) assert(field.enum.includes(example), `${product.id}.${field.key}`)
    if (field.maxLength) assert(example.length <= field.maxLength, `${product.id}.${field.key}`)
    if (field.type === 'integer') assert(example >= field.minimum && example <= field.maximum)
  }
  // 상품마다 적어 둔 예시로 주문하면 결제 단계는 한도 안일 때만 바로 이어집니다.
  for (const variant of product.variants) {
    const price = variant.price.amount
    for (const limit of [0, price - 1000, price, price + 1000]) {
      const stop = openingLines('예시', { product, variant }, limit).at(-1).record.error === 'unresolved_constraint'
      assert.equal(stop, limit === 0 || price > limit)
      assert.equal(stop, needsHuman(price, limit))
      const other = cheaper({ product, variant }, limit)
      if (other) assert(other.variant.price.amount <= limit && other.variant.price.amount < price)
    }
    const lines = closingLines({ product, variant }, 'limit', 'DEMO-1')
    assert(lines.every((line) => line.record.demo === true))
    assert.equal(lines[0].record.charged.amount, 0)
  }
}

for (const [line, id] of [
  ['토요일 2시 가평에서 가족 4명 캠핑 초대장', 'invite-one-line'],
  ['보라매 하원길에 빠르게 달리기 기능을 더해 줘', 'game-feature'],
  ['동네 목공방 소개 페이지', 'page-intro'],
  ['회의 요약 도구 비교 글', 'post-compare'],
  ['움직이는 로고 글자', 'motion-word'],
  ['비 오는 시장에서 배달하는 3D 게임', 'game-mini']
]) assert.equal(pickProduct(line)?.product.id, id, line)
assert.equal(pickProduct('오늘 날씨 어때'), null)
assert.equal(permit(5000, new Date(0)).signature, null)
console.log(`order: 상품 ${products.length}개와 한도 규칙 확인`)
