import { inputsOf, products, won, type Product, type Variant } from './catalog'

// AI 주문 체험의 규칙입니다. 실제 AI도, 서버도, 결제 연동도 쓰지 않고 브라우저 안에서만 돕니다.
// 단계와 이름은 AP2 0.2(허락 → 결제 → 기록)를 빌렸습니다. 서명이 없으므로 진짜 위임장이 아닙니다.

export const LIMIT_MAX = 400000
export const LIMIT_STEP = 1000

export const STEPS = ['주문', '견적', '한도 확인', '데모 결제', '제작', '사람 확인', '납품']

export type Pick = { product: Product; variant: Variant }
export type Speaker = 'buyer' | 'factory' | 'pay' | 'human'
/** step: STEPS에서 몇 번째 단계의 말인지 */
export type Line = { from: Speaker; step: number; text: string; record?: Record<string, unknown> }

/** 한 줄에서 맞는 상품을 고릅니다. 낱말이 길게 맞을수록 점수가 높고, 하나도 맞지 않으면 null입니다. */
export function pickProduct(line: string): Pick | null {
  const text = ` ${line.trim().toLowerCase()} `
  let best: Product | null = null
  let top = 0
  for (const product of products) {
    const score = product.tags.reduce((sum, tag) => sum + (text.includes(tag) ? tag.length : 0), 0) + (text.includes(product.title.toLowerCase()) ? 20 : 0)
    if (score > top) {
      best = product
      top = score
    }
  }
  return best && { product: best, variant: best.variants[0] }
}

/** limit이 0이면 금액과 상관없이 매번 사람에게 묻습니다. */
export const needsHuman = (amount: number, limit: number) => limit === 0 || amount > limit

/** 한도 안에서 살 수 있는 같은 종류의 다른 상품. 가장 비싼 것부터 봅니다. */
export function cheaper({ product, variant }: Pick, limit: number): Pick | null {
  const options = products
    .filter((item) => item.metadata.category_id === product.metadata.category_id)
    .flatMap((item) => item.variants.map((option) => ({ product: item, variant: option })))
    .filter((option) => option.variant.id !== variant.id && option.variant.price.amount <= limit && option.variant.price.amount < variant.price.amount)
    .sort((a, b) => b.variant.price.amount - a.variant.price.amount)
  return options[0] ?? null
}

const demo = { demo: true, signature: null }
const payee = { name: 'ThinkThenRun', website: 'https://www.thinkthenrun.com' }

/** 방문자가 미리 준 허락 */
export const permit = (limit: number, at: Date) => ({
  ...demo,
  vct: 'mandate.payment.open.1',
  constraints: [
    { type: 'payment.amount_range', currency: 'KRW', max: limit },
    { type: 'payment.allowed_payees', allowed: [payee] }
  ],
  iat: Math.floor(at.getTime() / 1000),
  exp: Math.floor(at.getTime() / 1000) + 3600
})

const name = ({ product, variant }: Pick) => (product.variants.length > 1 ? `${product.title}(${variant.title})` : product.title)

export const firstInput = (product: Product) => inputsOf(product).find((field) => field.required) ?? inputsOf(product)[0]

/** 고르기부터 한도 확인까지 */
export function openingLines(line: string, pick: Pick, limit: number): Line[] {
  const { product, variant } = pick
  const amount = variant.price.amount
  const { min, max } = product.metadata.lead_time_hours
  return [
    {
      from: 'buyer', step: 0,
      text: `카탈로그에서 ‘${name(pick)}’ 스펙을 읽었습니다.`,
      record: { read: '/services/factory/catalog.json', selected: variant.id, human_review: product.metadata.human_review.required }
    },
    {
      from: 'buyer', step: 0,
      text: `주문서를 보냅니다. ${firstInput(product).title}: ${line}`,
      record: { ...demo, line_items: [{ item: { id: variant.id }, quantity: 1 }], input: { [firstInput(product).key]: line } }
    },
    {
      from: 'factory', step: 1,
      text: `견적은 ${won(amount)}, 기간은 ${min}~${max}시간입니다. 수정 ${product.metadata.revisions_included}번이 들어 있고, 넘기기 전에 사람이 확인합니다.`,
      record: { ...demo, status: 'quoted', total: variant.price, lead_time_hours: { min, max }, revisions_included: product.metadata.revisions_included }
    },
    needsHuman(amount, limit)
      ? {
          from: 'buyer', step: 2,
          text: limit === 0 ? '매번 물어보라고 하셨습니다. 결제하지 않고 멈춥니다.' : `허락받은 한도 ${won(limit)}보다 ${won(amount - limit)} 많습니다. 결제하지 않고 멈춥니다.`,
          record: { ...demo, error: 'unresolved_constraint', constraint: 'payment.amount_range', max: limit, amount }
        }
      : {
          from: 'buyer', step: 2,
          text: `허락받은 한도 ${won(limit)} 안입니다. 묻지 않고 결제로 넘어갑니다.`,
          record: { ...demo, constraint: 'payment.amount_range', max: limit, amount, result: 'pass' }
        }
  ]
}

/** 사람이 직접 주문하고 데모로 결제할 때의 기록 */
export function directLines(line: string, pick: Pick, number: string): Line[] {
  const field = firstInput(pick.product)
  return [
    {
      from: 'human', step: 0,
      text: `직접 주문합니다. ${field.title}: ${line}`,
      record: { ...demo, line_items: [{ item: { id: pick.variant.id }, quantity: 1 }], input: { [field.key]: line } }
    },
    ...closingLines(pick, 'human', number)
  ]
}

/** 데모 결제부터 납품까지 */
export function closingLines(pick: Pick, approvedBy: 'limit' | 'human', number: string): Line[] {
  const { product, variant } = pick
  return [
    {
      from: 'pay', step: 3,
      text: `데모 결제 ${won(variant.price.amount)}을 기록했습니다. 실제로 빠져나간 돈은 0원입니다.`,
      record: { ...demo, vct: 'mandate.payment.1', transaction_id: number, payee, payment_amount: variant.price, approved_by: approvedBy, charged: { amount: 0, currency: 'KRW' } }
    },
    { from: 'factory', step: 4, text: `(체험) 만드는 단계입니다. 실제 주문이라면 이것을 만듭니다: ${product.metadata.deliverables.join(', ')}.`, record: { ...demo, status: 'making', order_id: number } },
    {
      from: 'factory', step: 5,
      text: `(체험) 사람이 확인하는 단계입니다. ${product.metadata.human_review.checks}`,
      record: { ...demo, status: 'human_review', acceptance_criteria: product.metadata.acceptance_criteria }
    },
    {
      from: 'factory', step: 6,
      text: '(체험) 확인을 마치고 넘기는 단계입니다. 체험 영수증을 남깁니다.',
      record: { ...demo, status: 'Success', order_id: number, reference: 'mandate.payment.1' }
    }
  ]
}

/** 체험 번호. 실제 주문 번호와 헷갈리지 않게 DEMO로 시작합니다. */
export const demoNumber = (at: Date) => `DEMO-${String(at.getTime()).slice(-6)}`
