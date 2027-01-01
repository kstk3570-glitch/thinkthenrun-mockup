import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import Scene from '../motion/Scene'

const MEDIA = import.meta.env.VITE_PROPOSAL ? './insights-media' : '/insights-media'

const MOTIONS = {
  snow: {
    label: '분홍 구슬이 눈밭을 구르며 길을 내는 3D 모션',
    load: () => import('../motion/snow'),
    className: 'aspect-[4/3] sm:aspect-video'
  },
  coffee: {
    label: '커피잔 사진 한 장으로 만든 입체가 좌우로 도는 3D 모션',
    load: () => import('../motion/photo').then((m) => m.createPhoto(`${MEDIA}/coffee.jpg`, `${MEDIA}/coffee-depth.png`)()),
    className: 'aspect-[4/3] bg-[#1B1D26] sm:aspect-video'
  }
}

/** 글 본문의 <div data-motion="이름"></div> 자리에 만져 볼 수 있는 3D 모션을 넣습니다. */
export default function PostMotion({ root, slug }: { root: RefObject<HTMLElement>; slug: string }) {
  const [spot, setSpot] = useState<HTMLElement | null>(null)
  useEffect(() => setSpot(root.current?.querySelector<HTMLElement>('[data-motion]') ?? null), [root, slug])

  const motion = MOTIONS[spot?.dataset.motion as keyof typeof MOTIONS]
  if (!spot || !motion) return null
  return createPortal(<Scene key={slug} load={motion.load} watch={slug} label={motion.label} className={motion.className} />, spot)
}
