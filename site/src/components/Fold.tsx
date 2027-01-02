/** 접힌 줄의 제목 칸. 바깥 details에 group을 붙여 씁니다. */
export const foldRow =
  'grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-6 hover:text-magenta-deep md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_auto] [&::-webkit-details-marker]:hidden [&>*]:col-start-1 [&>:nth-child(2)]:row-start-2 [&>svg]:col-start-2 md:[&>:nth-child(2)]:col-start-2 md:[&>:nth-child(2)]:row-start-1 md:[&>svg]:col-start-3'

/** 접혔을 때 더하기, 펼쳤을 때 빼기 */
export function FoldMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="row-start-1 h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M3 12h18" />
      <path d="M12 3v18" className="group-open:hidden" />
    </svg>
  )
}
