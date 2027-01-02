import data from '../content/catalog.json'

// 화면도 에이전트가 읽는 파일(public/services/factory/catalog.json)과 같은 내용을 씁니다. 고칠 때는 content/catalog.json을 고칩니다.
export type Product = (typeof data)['products'][number]
export type Variant = Product['variants'][number]
export type InputField = {
  title: string
  type: string
  format?: string
  enum?: string[]
  minimum?: number
  maximum?: number
  maxLength?: number
  examples: (string | number)[]
}

export const catalog = data
export const products: Product[] = data.products
export const categories = data.categories

export const won = (amount: number) => `${amount.toLocaleString('ko-KR')}원`

export const priceText = ({ price_range: { min, max } }: Product) =>
  min.amount === max.amount ? won(min.amount) : `${won(min.amount)}부터 ${won(max.amount)}까지`

export const hoursText = ({ metadata: { lead_time_hours: { min, max } } }: Product) =>
  max <= 24 ? `${min}~${max}시간` : `${Math.round(min / 24)}~${Math.round(max / 24)}일`

export const inputsOf = (product: Product) =>
  Object.entries(product.metadata.input_schema.properties as unknown as Record<string, InputField>).map(([key, field]) => ({
    key,
    ...field,
    required: (product.metadata.input_schema.required as string[]).includes(key)
  }))

export const productById = (id: string | null) => products.find((product) => product.id === id)
