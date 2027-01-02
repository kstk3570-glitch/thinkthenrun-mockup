import { Link, useLocation } from 'react-router-dom'
import { wrap } from './ui'

const TABS = [
  ['/services/factory', '공장'],
  ['/services/factory/products', '상품'],
  ['/services/factory/order', 'AI 주문 체험']
]

/** 소프트웨어 공장 서비스의 세 화면을 오가는 메뉴 */
export default function FactoryTabs() {
  const { pathname } = useLocation()
  const here = pathname.replace(/\/+$/, '')
  return (
    <nav aria-label="소프트웨어 공장" className="border-b-2 border-night bg-white">
      <div className={`${wrap} flex flex-wrap gap-x-7`}>
        {TABS.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            aria-current={here === to ? 'page' : undefined}
            className="inline-flex min-h-[52px] items-center border-b-4 border-transparent pt-1 text-[17px] font-bold hover:text-magenta-deep aria-[current=page]:border-magenta aria-[current=page]:font-extrabold"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
