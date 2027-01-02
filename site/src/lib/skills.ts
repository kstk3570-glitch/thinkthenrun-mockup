export const CHECKED = '2027년 1월 2일'

export type Skill = {
  name: string
  title: string
  when: string
  adds: string
  ask: string
}

export type SkillPack = {
  id: 'three' | 'blender'
  label: string
  title: string
  intro: string
  repo: string
  url: string
  /** 받기 전에 알아야 할 조건 */
  needs: string
  install: string
  skills: Skill[]
}

const installLine = (repo: string, skills: Skill[]) =>
  `npx skills add ${repo} --skill ${skills.map((skill) => skill.name).join(' ')} -a claude-code`

const three: Skill[] = [
  {
    name: 'threejs-fundamentals',
    title: '장면의 뼈대',
    when: '빈 페이지에서 3D를 처음 띄울 때',
    adds: '카메라, 화면 크기, 반복 재생을 지금 버전에 맞는 방식으로 잡습니다. 예전 예제에서 흔히 보이는 사라질 기능도 피하게 합니다.',
    ask: '/threejs-fundamentals 화면 가득 천천히 도는 정육면체 하나를 만들어 줘. 창 크기를 바꿔도 찌그러지지 않고, 페이지를 떠나면 메모리를 비우게 해 줘.'
  },
  {
    name: 'threejs-loaders',
    title: '모형 불러오기',
    when: 'Blender에서 만든 GLB를 웹에 올릴 때',
    adds: '압축된 GLB를 푸는 설정과 색이 틀어지지 않게 하는 규칙, 같은 캐릭터를 여러 개 복제하는 방법이 들어 있습니다.',
    ask: '/threejs-loaders public/models/chair.glb를 불러와 화면 가운데에 놓아 줘. 불러오는 동안 진행률을 보여 주고, 실패하면 안내 문구를 띄워 줘.'
  },
  {
    name: 'threejs-animation',
    title: '움직임',
    when: '동작을 재생하거나 자연스럽게 이을 때',
    adds: '걷기에서 달리기로 넘어가듯 두 동작을 섞는 법과, 코드로 만든 움직임을 그 위에 얹는 순서를 알려 줍니다.',
    ask: '/threejs-animation 모형에 든 idle과 walk 동작을 단추로 바꾸게 해 줘. 바뀔 때 0.4초 동안 부드럽게 이어 줘.'
  },
  {
    name: 'threejs-shaders',
    title: '나만의 질감',
    when: '물결, 녹아 없어짐, 빛나는 테두리를 만들 때',
    adds: '자주 쓰는 효과의 셰이더 코드와 디버깅 방법이 있습니다. 직접 쓴 셰이더만 어둡게 나오는 문제도 다룹니다.',
    ask: '/threejs-shaders 로고가 아래에서 위로 녹아 사라지는 효과를 만들어 줘. 경계는 분홍색으로 빛나고, 속도는 변수 하나로 조절하게 해 줘.'
  },
  {
    name: 'threejs-performance',
    title: '버벅임 줄이기',
    when: '휴대폰에서 끊기거나 뜨거워질 때',
    adds: '고치기 전에 먼저 재게 합니다. 그리는 횟수, 메모리, 화면 배율 가운데 무엇이 문제인지 가려낸 뒤 손봅니다.',
    ask: '/threejs-performance 이 장면이 휴대폰에서 끊겨. 먼저 그리기 횟수와 메모리를 재서 표로 보여 줘. 고치는 건 내가 보고 정할게.'
  }
]

const blender: Skill[] = [
  {
    name: 'blender-core',
    title: 'Blender 다루기의 기본',
    when: '무엇을 하든 가장 먼저',
    adds: '파일을 열어 살피고, 스크립트를 실행하고, 결과를 검사하는 도구가 들어 있습니다. 아래 네 개도 이 Skill의 실행 도구를 씁니다.',
    ask: '/blender-core scene.blend를 열어 물체 목록, 단위, 카메라 설정을 정리해 줘. 아직 아무것도 고치지 마.'
  },
  {
    name: 'blender-geometry-nodes',
    title: '규칙으로 만드는 모양',
    when: '반복되는 무늬나 모션 그래픽을 만들 때',
    adds: '노드를 하나씩 잇는 대신 설계를 글로 적어 한 번에 만듭니다. 만든 뒤에도 개수나 간격을 숫자로 바꿀 수 있습니다.',
    ask: '/blender-geometry-nodes 막대 40개가 물결치듯 오르내리는 장치를 만들어 줘. 개수, 높이, 속도는 내가 숫자로 바꿀 수 있게 꺼내 줘.'
  },
  {
    name: 'blender-lighting-lookdev',
    title: '조명과 회전 영상',
    when: '제품 사진처럼 보이게 하고 싶을 때',
    adds: '스튜디오 조명, 배경, 한 바퀴 도는 카메라를 한꺼번에 놓습니다. 금속과 유리에 빛이 맺히는 모양을 보는 기준도 있습니다.',
    ask: '/blender-lighting-lookdev Bottle에 스튜디오 조명과 배경을 깔고 120프레임 회전 영상을 준비해 줘. 원본은 두고 다른 이름으로 저장해 줘.'
  },
  {
    name: 'blender-rendering',
    title: '그림과 영상 뽑기',
    when: '오래 걸리는 렌더링을 시작하기 전에',
    adds: '작은 시험 그림부터 뽑아 시간을 어림합니다. 정지 그림, 연속 그림, MP4를 쓰임에 맞게 고릅니다.',
    ask: '/blender-rendering 1, 60, 120프레임만 절반 크기로 먼저 뽑아 줘. 한 장에 걸린 시간으로 전체 시간을 계산해 알려 줘.'
  },
  {
    name: 'blender-export-pipelines',
    title: '웹으로 내보내기',
    when: 'Three.js나 게임 엔진으로 넘길 때',
    adds: '웹용 GLB로 내보낸 다음, 그 파일을 다시 열어 크기와 재질, 움직임이 그대로인지 원본과 견줍니다.',
    ask: '/blender-export-pipelines Chair를 웹용 GLB로 내보내 줘. 다시 불러와서 크기와 재질이 원본과 같은지 확인하고 파일 용량도 알려 줘.'
  }
]

export const PACKS: SkillPack[] = [
  {
    id: 'three',
    label: 'Three.js',
    title: 'Three.js에 쓰는 다섯 개',
    intro: '웹 화면에서 움직이는 3D를 만들 때 씁니다. 처음이라면 위에서부터 하나씩 써 보세요.',
    repo: 'CloudAI-X/threejs-skills',
    url: 'https://github.com/CloudAI-X/threejs-skills',
    needs: 'Three.js r186을 기준으로 쓴 Skill입니다. 내 프로젝트의 버전이 다르면 부탁할 때 버전을 함께 적으세요.',
    install: installLine('CloudAI-X/threejs-skills', three),
    skills: three
  },
  {
    id: 'blender',
    label: 'Blender',
    title: 'Blender에 쓰는 다섯 개',
    intro: 'Blender를 열어 둔 채 말로 시키거나, 파일만 주고 뒤에서 작업하게 할 때 씁니다.',
    repo: 'EL4CTEO/blender-skills',
    url: 'https://github.com/EL4CTEO/blender-skills',
    needs: 'Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다. blender-core는 꼭 함께 설치하세요. 열려 있는 Blender를 바로 움직이려면 Blender용 MCP 연결도 따로 해야 합니다.',
    install: installLine('EL4CTEO/blender-skills', blender),
    skills: blender
  }
]

export const FLOW: { title: string; skill: string; text: string }[] = [
  { title: '만들기', skill: 'blender-geometry-nodes', text: '움직일 모양을 Blender에서 만듭니다.' },
  { title: '내보내기', skill: 'blender-export-pipelines', text: '웹용 GLB로 뽑고 다시 열어 확인합니다.' },
  { title: '불러오기', skill: 'threejs-loaders', text: '웹 페이지에 모형을 올립니다.' },
  { title: '가볍게 하기', skill: 'threejs-performance', text: '휴대폰에서 재 보고 무거운 곳을 줄입니다.' }
]

export const ASKS: { bad: string; good: string; why: string }[] = [
  {
    bad: '멋진 3D 만들어 줘',
    good: '첫 화면에 높이 500px로 들어갈 3D야. 막대 12개가 2초마다 글자로 바뀌게 해 줘',
    why: '크기, 개수, 시간을 숫자로 적으면 다시 시킬 일이 줄어듭니다.'
  },
  {
    bad: '느린데 고쳐 줘',
    good: '먼저 재서 원인을 알려 줘. 고치는 건 내가 보고 정할게',
    why: '원인을 모른 채 고치면 멀쩡한 곳까지 바뀝니다.'
  },
  {
    bad: '다 됐어?',
    good: '화면을 찍어서 보여 주고, 처음 부탁과 다른 점을 적어 줘',
    why: '3D는 오류 없이 돌아가도 화면이 이상할 수 있습니다.'
  }
]
