import { Link, useLocation } from 'react-router-dom'

const TABS = [
  { label: '도구 고르기', to: '/ai-guide' },
  { label: 'Skill 쓰기', to: '/ai-guide/skills' },
  { label: 'NVIDIA Build', to: '/ai-guide/nvidia-build' }
]

/** Tools 안의 페이지를 오가는 메뉴 */
export default function ToolsTabs() {
  const { pathname } = useLocation()
  return (
    <nav aria-label="Tools 메뉴" className="flex w-fit border-2 border-night">
      {TABS.map(({ label, to }) => (
        <Link
          key={to}
          to={to}
          aria-current={pathname === to ? 'page' : undefined}
          className="inline-flex min-h-11 items-center px-3 text-[15px] sm:px-5 sm:text-[17px] font-bold hover:bg-white aria-[current=page]:bg-night aria-[current=page]:text-white"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
