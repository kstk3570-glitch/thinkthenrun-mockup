import type { ReactNode } from 'react'

export const wrap = 'mx-auto max-w-[1360px] px-[clamp(20px,4vw,56px)]'
export const textLink =
  'inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-magenta-deep'
export const itemTitle = 'text-[clamp(24px,2.4vw,30px)] font-extrabold leading-[1.3]'
export const body = 'text-[17px] leading-[1.65]'
export const pageTitle = 'text-[clamp(44px,7vw,96px)] font-extrabold leading-[1.1] tracking-[-0.04em]'
export const bandTitle = 'text-balance text-[clamp(32px,4.4vw,60px)] font-extrabold leading-[1.18] tracking-[-0.03em]'
export const pageMain = 'break-keep bg-white font-display text-night [overflow-wrap:anywhere]'

/** 이름과 설명이 줄지어 놓이는 목록 */
export function Facts({ items, line }: { items: [string, ReactNode][]; line: string }) {
  return (
    <dl className="grid gap-x-[clamp(28px,4vw,56px)] gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([name, text]) => (
        <div key={name} className={`border-t-2 pt-4 ${line}`}>
          <dt className="text-[19px] font-extrabold leading-[1.4]">{name}</dt>
          <dd className="mt-1.5 text-[17px] leading-[1.65]">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

// 실험실 조작부
export const actionButton =
  'inline-flex min-h-[52px] items-center justify-center bg-night px-6 text-[17px] font-bold text-white enabled:hover:bg-[#30333D] disabled:cursor-not-allowed disabled:opacity-35'
export const plainButton =
  'inline-flex min-h-[52px] items-center justify-center border-2 border-night px-5 text-[17px] font-bold enabled:hover:bg-night enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-35'
export const field =
  'mt-1.5 block min-h-[52px] w-full min-w-0 border-2 border-night bg-white px-4 text-[17px] font-normal tabular-nums text-night disabled:opacity-50'
export const labTitle = 'text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.25] tracking-[-0.02em]'
