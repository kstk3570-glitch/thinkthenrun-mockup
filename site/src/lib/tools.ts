export type JobId = 'write' | 'image' | 'video' | 'voice' | 'slides' | 'code' | 'flow' | 'web3d'

type Tool = {
  name: string
  url: string
  when: string
  note: string
  /** 이 사이트나 서비스를 만들 때 실제로 쓴 도구 */
  used?: boolean
}

export type Job = { id: JobId; label: string; answer: string; tools: Tool[] }

export const CHECKED = '2027년 1월 1일'

export const JOBS: Job[] = [
  {
    id: 'write',
    label: '글쓰기',
    answer: '긴 글을 다듬을지, 자료와 함께 쓸지부터 정하세요.',
    tools: [
      { name: 'Claude', url: 'https://claude.ai', when: '긴 글을 쓰고 여러 번 고칠 때', note: '초안을 주고 어디를 왜 고칠지 먼저 물어보면 좋습니다.' },
      { name: 'ChatGPT', url: 'https://chatgpt.com', when: '글과 이미지를 한곳에서 만들 때', note: '글에 넣을 그림까지 이어서 부탁할 수 있습니다.' },
      { name: 'Gemini', url: 'https://gemini.google.com', when: 'Gmail과 Google 문서를 주로 쓸 때', note: '쓰던 화면 안에서 바로 부를 수 있습니다.' }
    ]
  },
  {
    id: 'image',
    label: '이미지',
    answer: '그림 안에 글자가 들어가면 ChatGPT, 분위기가 먼저면 Midjourney입니다.',
    tools: [
      { name: 'ChatGPT 이미지', url: 'https://chatgpt.com', when: '포스터나 메뉴판처럼 글자가 들어갈 때', note: '긴 글자를 비교적 정확하게 씁니다. 한글은 꼭 다시 읽어 보세요.' },
      { name: 'Midjourney', url: 'https://www.midjourney.com', when: '분위기와 색감이 중요할 때', note: '그림 속 글자에는 약합니다. 글자는 나중에 얹으세요.' },
      { name: 'Nano Banana (Gemini)', url: 'https://gemini.google.com', when: '가진 사진을 고치거나 많이 만들 때', note: '빠르고 값이 낮은 편입니다.' }
    ]
  },
  {
    id: 'video',
    label: '영상',
    answer: '소리까지 한 번에 필요하면 Veo나 Kling, 직접 편집하려면 Runway입니다.',
    tools: [
      { name: 'Veo', url: 'https://labs.google/flow', when: '대사와 효과음까지 한 번에 만들 때', note: '한 번에 8초씩 만들고 이어 붙입니다.' },
      { name: 'Runway', url: 'https://runwayml.com', when: '카메라 움직임을 직접 정하고 편집할 때', note: '만들기와 편집이 한 화면에 있습니다.' },
      { name: 'Kling', url: 'https://klingai.com', when: '끊기지 않는 긴 장면이 필요할 때', note: '4.0부터 한 번에 30초까지 만듭니다.' }
    ]
  },
  {
    id: 'voice',
    label: '목소리',
    answer: '감정이 들어간 한국어 목소리는 ElevenLabs부터 들어 보세요.',
    tools: [
      { name: 'ElevenLabs', url: 'https://elevenlabs.io/ko/text-to-speech', when: '말투와 감정을 조절하고 싶을 때', note: '“[부드럽게]”처럼 지시를 글 안에 적습니다.' },
      { name: 'Murf', url: 'https://murf.ai', when: '안내 영상이나 교육 자료를 읽힐 때', note: '내 목소리든 남의 목소리든 복제는 허락부터 받으세요.' }
    ]
  },
  {
    id: 'slides',
    label: '발표 자료',
    answer: '내용만 있으면 Gamma, 꾸밀 것이 많으면 Canva입니다.',
    tools: [
      { name: 'Gamma', url: 'https://gamma.app', when: '글만 있고 발표 자료가 급할 때', note: '개요를 붙여 넣으면 첫 벌이 나옵니다.' },
      { name: 'Canva', url: 'https://www.canva.com', when: '템플릿을 골라 직접 꾸밀 때', note: '발표 자료 말고 포스터와 카드에도 씁니다.' },
      { name: 'Figma', url: 'https://www.figma.com', when: '화면 디자인과 발표를 함께 할 때', note: '여럿이 같은 파일을 고칠 때 편합니다.' }
    ]
  },
  {
    id: 'code',
    label: '코딩',
    answer: '일을 통째로 맡기면 Claude Code, 옆에서 보며 고치면 Cursor입니다.',
    tools: [
      { name: 'Claude Code', url: 'https://claude.com/claude-code', when: '여러 파일을 고치는 일을 맡길 때', note: '이 사이트의 3D 첫 화면을 함께 만들었습니다.', used: true },
      { name: 'Cursor', url: 'https://cursor.com', when: '편집기에서 한 줄씩 보며 고칠 때', note: '바뀐 곳을 바로 보고 받을지 정합니다.' }
    ]
  },
  {
    id: 'flow',
    label: '자동화',
    answer: '연결할 앱이 많으면 Zapier, 직접 서버에 두려면 n8n입니다.',
    tools: [
      { name: 'Zapier', url: 'https://zapier.com', when: '쓰는 앱이 많고 빨리 연결할 때', note: '단계마다 요금이 세어집니다.' },
      { name: 'Make', url: 'https://www.make.com', when: '갈림길이 많은 흐름을 눈으로 그릴 때', note: '흐름이 그림으로 보여 고치기 쉽습니다.' },
      { name: 'n8n', url: 'https://n8n.io', when: '내 서버에서 돌리고 싶을 때', note: '한 번 실행을 한 번으로 셉니다. 서버 관리는 직접 합니다.' },
      { name: 'GitHub Actions', url: 'https://github.com/features/actions', when: '코드 저장소에서 정해진 시간에 돌릴 때', note: '이 사이트의 논문 수집과 배포를 맡고 있습니다.', used: true }
    ]
  },
  {
    id: 'web3d',
    label: '3D 웹',
    answer: '코드로 움직이면 Three.js, 모양을 직접 빚으려면 Blender입니다.',
    tools: [
      { name: 'Three.js', url: 'https://threejs.org', when: '웹에서 누르면 반응하는 3D를 만들 때', note: '이 사이트의 모든 3D 모션에 썼습니다.', used: true },
      { name: 'Blender', url: 'https://www.blender.org', when: '모형을 직접 만들거나 영상으로 뽑을 때', note: '무료입니다. 만든 모형을 웹으로 가져올 수 있습니다.' }
    ]
  }
]

/** 예전 주소의 분류 이름을 새 이름으로 잇습니다. */
export const OLD_CATEGORY: Record<string, JobId> = {
  writing: 'write', image: 'image', video: 'video', voice: 'voice', workflow: 'image', coding: 'code', agent: 'flow',
  llm: 'code', infra: 'code', design: 'slides', 'graphics-3d': 'web3d', productivity: 'flow', specialized: 'web3d'
}

export const GONE = [
  { name: 'Sora', when: '2026년 9월 24일', what: '개발자용 연결 종료', to: 'video' as JobId, next: '영상 도구 보기' },
  { name: 'DALL·E 3', when: '2026년 5월 12일', what: '개발자용 연결 종료', to: 'image' as JobId, next: '이미지 도구 보기' },
  { name: 'Play.ht', when: '2025년 12월 31일', what: '서비스 종료', to: 'voice' as JobId, next: '목소리 도구 보기' },
  { name: 'AutoGen', when: '2026년 11월 확인', what: '새 기능 개발 중단, Microsoft Agent Framework로 이동', to: 'flow' as JobId, next: '자동화 도구 보기' }
]

export const BUILT_WITH = [
  { part: '3D 모션', tool: 'Three.js', how: '첫 화면의 막대부터 이 페이지의 모형까지 코드로 그립니다.' },
  { part: '화면', tool: 'React, Tailwind CSS', how: '페이지와 단추, 글 목록을 만듭니다.' },
  { part: '코드 작업', tool: 'Claude Code', how: '첫 화면을 3D로 바꾸는 일을 함께했습니다.' },
  { part: '논문 모으기', tool: 'GitHub Actions, arXiv', how: '매일 새 논문을 모아 글감으로 쌓아 둡니다.' },
  { part: '공개', tool: 'Cloudflare Pages', how: '고친 내용을 사이트에 올립니다.' },
  { part: '모의매매', tool: 'Python, FastAPI', how: '긴 기간의 모의매매를 내 컴퓨터에서 돌립니다.' }
]
