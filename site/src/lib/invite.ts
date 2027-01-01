export type InviteKind = 'meal' | 'birthday' | 'trip' | 'party'
export type Invite = { line: string; kind: InviteKind; title: string; when: string; where: string; who: string }

const KINDS: [RegExp, InviteKind, string][] = [
  [/생일/, 'birthday', '생일 파티'],
  [/돌잔치/, 'birthday', '돌잔치'],
  [/캠핑/, 'trip', '캠핑'],
  [/등산|트레킹/, 'trip', '등산 모임'],
  [/여행/, 'trip', '여행'],
  [/소풍|피크닉/, 'trip', '소풍'],
  [/회식/, 'meal', '회식'],
  [/저녁 식사|점심|브런치|식사|밥/, 'meal', '식사 모임'],
  [/송년|연말/, 'party', '송년 모임'],
  [/결혼/, 'party', '결혼식'],
  [/독서/, 'party', '독서 모임']
]

const WHEN =
  /((?:다음|이번)\s?(?:주|달)|오늘|내일|모레|\d{1,2}월\s?\d{1,2}일|(?:(?:다음|이번)\s?)?(?:[월화수목금토일]요일|주말)|아침|점심|저녁|밤|오전|오후|(?:\d{1,2}|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)시(?:\s?반)?)/g

/** 한 줄에서 모임 종류, 때, 곳, 사람을 골라냅니다. 소개 모션용이며 실제 서비스의 AI와는 다릅니다. */
export function readInvite(input: string): Invite {
  const line = input.trim().replace(/\s+/g, ' ')
  const found = KINDS.find(([pattern]) => pattern.test(line))
  return {
    line,
    kind: found?.[1] ?? 'party',
    title: found?.[2] ?? '우리 모임',
    when: (line.match(WHEN) ?? []).join(' '),
    where: line.match(/([가-힣A-Za-z0-9]+)에서/)?.[1] ?? '',
    who: line.match(/(?:[가-힣]+\s)?\d+명/)?.[0] ?? ''
  }
}
