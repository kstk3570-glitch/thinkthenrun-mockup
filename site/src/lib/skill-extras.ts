/** Three.js, Blender 묶음 밖에서 더 소개하는 것. 종류마다 설치하는 법이 다르다. */
export type Kind = 'Skill' | '플러그인' | 'MCP 서버' | '앱' | '규칙'

export type Extra = {
  name: string
  kind: Kind
  when: string
  adds: string
  /** 받기 전에 알아야 할 것 */
  watch: string
  /** 입력하는 곳과 차례로 넣을 명령. 없으면 원본 안내를 따른다 */
  install?: { where: string; lines: string[] }
  /** 명령만으로 끝나지 않을 때 */
  setup?: string
  ask: string
  url: string
  license: string
}

export type ExtraGroup = {
  id: string
  label: string
  title: string
  intro: string
  link?: { href: string; text: string }
  items: Extra[]
}

const CLAUDE = 'Claude Code 입력창에'
const TERMINAL = '터미널에'

const connect: Extra[] = [
  {
    name: 'MCP for Blender',
    kind: 'MCP 서버',
    when: '말로 시키며 열린 Blender를 바로 바꿀 때',
    adds: 'AI가 장면을 살피고 모양, 재질, 조명을 고칩니다. Poly Haven과 Sketchfab에서 모형을 찾아 넣는 기능도 있습니다.',
    watch: '기본 상태에서는 어떤 파이썬 코드든 실행할 수 있습니다. BLENDER_MCP_SAFE_MODE=1을 설정하면 위험한 코드를 막습니다. 익명 사용 기록은 처음부터 보내며, DISABLE_TELEMETRY=true로 끕니다. AI 모형 생성에는 유료 기능도 있습니다.',
    install: { where: TERMINAL, lines: ['claude mcp add blender uvx mcp-for-blender', 'uvx mcp-for-blender install-addon'] },
    setup: 'uv와 Python 3.10 이상, Blender 3.0 이상이 필요합니다. 설치한 뒤 Blender 환경 설정에서 애드온을 켜세요.',
    ask: '지금 열린 장면의 물체와 재질을 먼저 정리해 줘. 그다음 책상 위에 높이 12cm짜리 머그잔을 하나 만들고 화면을 찍어 보여 줘.',
    url: 'https://github.com/ahujasid/blender-mcp',
    license: 'GPL-3.0 이상'
  },
  {
    name: 'rust-blender-mcp',
    kind: 'MCP 서버',
    when: '정해진 도구로 빠르게 작업하고 싶을 때',
    adds: '모양 만들기부터 내보내기까지 도구 21개로 나누어 둡니다. AI가 코드를 직접 쓸 일이 적고, 바꾼 것은 한 단계씩 되돌릴 수 있습니다.',
    watch: '파이썬 실행은 처음부터 제한된 상태입니다. 아예 막으려면 --exec off로 켜세요. 다른 컴퓨터에서 접속하는 기능은 암호화되지 않으니 쓰지 않는 편이 안전합니다.',
    install: {
      where: TERMINAL,
      lines: ['npm install -g @el4cteo/rust-blender-mcp', 'rust-blender-mcp install', 'claude mcp add --scope user blender -- rust-blender-mcp']
    },
    setup: 'Node.js 18 이상과 Blender 4.2 이상이 필요합니다. 위의 Blender Skill 다섯 개를 만든 사람이 만들었습니다.',
    ask: '막대 12개를 둥글게 놓고 높이를 조금씩 다르게 해 줘. 끝나면 작은 크기로 한 장 렌더링해서 보여 줘.',
    url: 'https://github.com/EL4CTEO/rust-blender-mcp',
    license: 'Apache-2.0'
  },
  {
    name: 'MifBlender',
    kind: 'MCP 서버',
    when: '조각, 뼈대, 시뮬레이션까지 폭넓게 시킬 때',
    adds: '도구가 700개를 넘습니다. 도구마다 입력값을 검사하고 결과를 다시 읽어 확인합니다. 바꾼 것은 한 단계씩 되돌립니다.',
    watch: '어떤 파이썬 코드든 실행하는 run_python이 처음부터 켜져 있습니다. 애드온 설정에서 Allow run_python을 끌 수 있습니다. 무료이지만 오픈소스는 아니어서, 팔거나 고친 것을 배포할 수 없습니다.',
    install: { where: 'Blender를 닫고 터미널에', lines: ['uvx mifblender-mcp setup'] },
    setup: 'uv와 Blender 3.6에서 5.3 사이가 필요합니다. 설치 프로그램이 바꿀 것을 먼저 보여 주고 물어봅니다.',
    ask: '이 캐릭터에 걷기용 뼈대를 넣어 줘. 팔과 다리를 한 번씩 굽혀 보고, 찌그러지는 곳이 있으면 고치기 전에 알려 줘.',
    url: 'https://github.com/mifsopo1/MifBlender',
    license: '애드온은 MIT, 서버는 자체 라이선스'
  },
  {
    name: 'Blender Agent Studio',
    kind: '플러그인',
    when: '만들고 검사하고 그림으로 뽑는 일까지 맡길 때',
    adds: '분야별 Skill 묶음과 연결 도구가 함께 들어 있습니다. 고칠 수 있는 .blend 파일과 그것을 만든 파이썬 코드, 렌더링한 그림을 같이 남깁니다.',
    watch: '만든 이도 처음 보는 Blender 코드는 실행하기 전에 읽어 보라고 안내합니다. 확인된 버전은 Blender 5.2 LTS입니다.',
    install: {
      where: TERMINAL,
      lines: ['claude plugin marketplace add ifBars/blender-agent-studio', 'claude plugin install blender-agent-studio@blender-agent-studio']
    },
    setup: 'Blender와 Bun 1.3.5 이상이 필요합니다.',
    ask: '나무 의자를 하나 만들어 줘. 앉는 높이는 45cm야. 앞, 옆, 위에서 본 그림을 뽑아 비율이 맞는지 확인해 줘.',
    url: 'https://github.com/ifBars/blender-agent-studio',
    license: 'MIT'
  },
  {
    name: 'CLI-Anything',
    kind: '플러그인',
    when: 'Blender 말고 다른 프로그램도 AI에게 맡기고 싶을 때',
    adds: '프로그램의 소스 코드를 읽고 AI가 쓸 명령어를 만들어 줍니다. Blender, GIMP, LibreOffice용은 이미 만들어져 있습니다.',
    watch: '새 명령어는 일곱 단계를 거쳐 만들어 시간과 사용량이 들 수 있습니다. Blender만 쓸 거라면 아래의 Blender용 Skill만 받으세요.',
    install: { where: TERMINAL, lines: ['npx skills add hkuds/cli-anything --skill cli-anything-blender -a claude-code', 'pip install cli-anything-blender'] },
    setup: 'Python 3.10 이상과 Blender 4.2 이상이 필요합니다. 윈도우에서는 Git for Windows도 설치하세요. 다른 프로그램용 명령어를 만드는 플러그인은 원본 안내를 보고 따로 설치합니다.',
    ask: '/cli-anything-blender 새 장면에 공과 바닥, 조명 하나를 놓고 렌더링해 줘. 어떤 명령을 썼는지도 차례로 적어 줘.',
    url: 'https://github.com/HKUDS/CLI-Anything',
    license: 'Apache-2.0'
  }
]

const scenes: Extra[] = [
  {
    name: 'Cinematic City',
    kind: 'Skill',
    when: '영화 같은 도시 장면을 코드로 만들 때',
    adds: '맨해튼을 나는 10초 영상을 Blender 코드만으로 만든 예제입니다. 만드는 과정을 적은 글 15장과 비슷한 장면을 만드는 Skill이 들어 있습니다.',
    watch: '맥의 Blender 5.3.1에서만 확인됐습니다. 전체 영상을 8K로 뽑는 데 17시간 반이 걸렸다고 하니 작은 그림부터 시험하세요. Abrar Ahmed의 작품을 다시 만든 것이라, 여기서 나온 결과물에는 그 이름을 남겨 달라고 합니다.',
    install: {
      where: TERMINAL,
      lines: ['git clone https://github.com/Prithvi-Web/cinematic-city-blender', 'cd cinematic-city-blender', './install.sh']
    },
    setup: 'Blender 5.3 이상, Python 3, ffmpeg가 필요합니다. install.sh를 실행하기 전에 내용을 읽어 보세요.',
    ask: '/cinematic-blender-shots 해 질 녘 강변 도시를 낮게 나는 5초 장면을 계획해 줘. 먼저 1프레임만 작은 크기로 뽑아 보여 줘.',
    url: 'https://github.com/Prithvi-Web/cinematic-city-blender',
    license: '코드는 MIT'
  },
  {
    name: 'Blender-Anything',
    kind: '플러그인',
    when: '휴대폰으로 찍은 공간을 3D로 옮길 때',
    adds: '영상에서 카메라가 움직인 길을 찾고 크기를 재어 Blender에 실제 크기로 다시 만듭니다. 물체마다 잰 것인지, 어림한 것인지, 짐작한 것인지 표시합니다.',
    watch: '영상의 장면을 AI가 봅니다. 찍어도 되는 곳만 찍고, 남의 집을 만든 모형은 허락을 받고 공유하세요.',
    install: {
      where: CLAUDE,
      lines: ['/plugin marketplace add TiElixir/blender-anything', '/plugin install blender-anything@blender-anything']
    },
    setup: 'Blender 5, ffmpeg, Python 3.10 이상이 필요합니다. 터미널에서 pip install numpy scipy pillow도 실행하세요.',
    ask: 'room.mp4에 찍힌 방을 Blender로 옮겨 줘. 방문 높이는 2.1m야. 짐작으로 만든 물체는 따로 목록으로 알려 줘.',
    url: 'https://github.com/TiElixir/blender-anything',
    license: 'MIT'
  },
  {
    name: 'Anyone3D',
    kind: 'Skill',
    when: '얼굴 사진 한 장으로 움직이는 3D 머리를 만들 때',
    adds: '표정 그림 세 장을 만든 뒤 얼굴을 맞춥니다. 웃기와 입 벌리기를 조절할 수 있는 Blender 파일이 나옵니다.',
    watch: 'Codex에 맞춘 Skill이고, 표정 그림은 GPT Image로 만듭니다. Claude Code에서 되는지는 확인하지 못했습니다. 본인이나 허락받은 사람의 사진만 쓰세요.',
    install: {
      where: TERMINAL,
      lines: [
        'git clone https://github.com/CharlieDreemur/Anyone3D.git "$HOME/.codex/skills/anyone3d"',
        'cd "$HOME/.codex/skills/anyone3d"',
        'python -m pip install -r requirements.txt'
      ]
    },
    setup: 'Python 3.10 이상과 Blender가 필요합니다. Tripo로 모형을 만드는 길을 고르면 사진을 올리고 요금이 들 수 있습니다.',
    ask: '$anyone3d 내 사진 me.jpg로 3D 머리를 만들어 줘. 표정 그림 세 장을 먼저 보여 주고, 내가 좋다고 하면 이어서 해 줘.',
    url: 'https://github.com/CharlieDreemur/Anyone3D',
    license: 'MIT'
  }
]

const everyday: Extra[] = [
  {
    name: 'superpowers',
    kind: '플러그인',
    when: '큰 기능을 만들기 전에 계획부터 세울 때',
    adds: '바로 코드를 쓰지 않고 질문과 계획부터 시작하게 합니다. 시험과 검토까지 순서대로 밟습니다.',
    watch: '단계가 많아 시간과 사용량이 더 듭니다. 글자 하나 고치는 일에는 맞지 않습니다.',
    install: { where: CLAUDE, lines: ['/plugin install superpowers@claude-plugins-official'] },
    ask: '예약 페이지를 만들고 싶어. 바로 만들지 말고 필요한 것을 먼저 물어본 다음, 계획을 적어서 보여 줘.',
    url: 'https://github.com/obra/superpowers',
    license: 'MIT'
  },
  {
    name: 'frontend-design',
    kind: '플러그인',
    when: '화면이 어디서 본 듯 밋밋할 때',
    adds: 'Anthropic이 만든 화면 디자인 안내서입니다. 글꼴, 색, 여백, 움직임을 분명한 방향으로 고르게 합니다.',
    watch: '취향까지 알지는 못합니다. 원하는 분위기와 피하고 싶은 것을 함께 적으세요.',
    install: { where: CLAUDE, lines: ['/plugin install frontend-design@claude-plugins-official'] },
    ask: '동네 빵집 소개 페이지를 만들어 줘. 갓 구운 빵처럼 따뜻한 느낌이면 좋겠고, 보라색 그라데이션은 쓰지 마.',
    url: 'https://claude.com/marketplace/plugins/frontend-design',
    license: '원본 저장소에서 확인'
  },
  {
    name: 'playwright',
    kind: '플러그인',
    when: '만든 페이지가 정말 눌리는지 확인할 때',
    adds: 'Microsoft가 만든 브라우저 조종 도구입니다. AI가 페이지를 열어 누르고, 입력하고, 화면을 찍습니다.',
    watch: '내가 만든 페이지에서만 쓰세요. 결제하거나 로그인하는 사이트를 맡기면 실수를 되돌리기 어렵습니다.',
    install: { where: CLAUDE, lines: ['/plugin install playwright@claude-plugins-official'] },
    setup: 'Node.js 20 이상이 필요합니다.',
    ask: 'localhost:5173을 열어 메뉴를 하나씩 눌러 봐. 휴대폰 크기에서도 해 보고, 안 열리는 것은 화면과 함께 알려 줘.',
    url: 'https://github.com/microsoft/playwright-mcp',
    license: 'Apache-2.0'
  },
  {
    name: 'security-guidance',
    kind: '플러그인',
    when: '로그인이나 개인정보를 다루는 코드를 쓸 때',
    adds: 'Anthropic이 만들었습니다. AI가 파일을 고칠 때, 대답을 마칠 때, 커밋할 때 위험한 코드가 있는지 살피고 고치게 합니다.',
    watch: '검토할 때마다 사용량이 더 듭니다. 놓치는 것도 있으니 이것만 믿고 공개하지 마세요.',
    install: { where: CLAUDE, lines: ['/plugin install security-guidance@claude-plugins-official'] },
    setup: 'Python 3.7 이상과 Git 저장소가 필요합니다. 커밋할 때 하는 깊은 검토에는 Python 3.10 이상이 필요합니다.',
    ask: '문의 양식을 저장하는 기능을 만들어 줘. 보안 경고가 나오면 무엇이 위험했는지 쉬운 말로 설명해 줘.',
    url: 'https://code.claude.com/docs/en/security-guidance',
    license: '원본 저장소에서 확인'
  },
  {
    name: '그릴 미(grill-me)',
    kind: '플러그인',
    when: '계획에 빠진 것이 있는지 알고 싶을 때',
    adds: '내 계획을 두고 AI가 꼬치꼬치 묻습니다. 미처 정하지 않은 것이 드러날 때까지 질문이 이어집니다.',
    watch: '그릴 미만 따로 오지 않고 같은 사람이 만든 Skill 20여 개가 함께 설치됩니다.',
    install: { where: CLAUDE, lines: ['/plugin install mattpocock-skills@claude-plugins-official'] },
    ask: '/grill-me 주말마다 여는 사진 수업을 온라인으로 팔려고 해. 한 번에 하나씩 물어봐 줘.',
    url: 'https://github.com/mattpocock/skills',
    license: 'MIT'
  },
  {
    name: '포니테일(ponytail)',
    kind: '플러그인',
    when: 'AI가 코드를 너무 많이 쓸 때',
    adds: '꼭 필요한 만큼만 짧게 쓰게 합니다. /ponytail 뒤에 lite, full, ultra를 붙여 세기를 고르고 off로 끕니다.',
    watch: 'superpowers와 함께 켜면 하나는 늘리고 하나는 줄이려 해 서로 부딪칠 수 있습니다. 하나씩 써 보세요.',
    install: { where: CLAUDE, lines: ['/plugin marketplace add DietrichGebert/ponytail', '/plugin install ponytail@ponytail'] },
    setup: 'Node.js가 필요합니다.',
    ask: '/ponytail-review 방금 바꾼 코드에서 없애도 되는 부분을 찾아 줘. 지우는 건 내가 보고 정할게.',
    url: 'https://github.com/DietrichGebert/ponytail',
    license: 'MIT'
  },
  {
    name: '카파시 네 줄',
    kind: '규칙',
    when: '아무것도 설치하지 않고 습관만 바꾸고 싶을 때',
    adds: '짐작하지 않기, 단순하게 하기, 시킨 곳만 고치기, 끝나면 확인하기. 이 네 가지를 대화 첫머리나 CLAUDE.md 파일에 적어 둡니다.',
    watch: 'AI 연구자 Andrej Karpathy가 짚은 문제를 바탕으로 다른 사람이 정리한 것입니다. Karpathy가 직접 만들지 않았습니다.',
    ask: '헷갈리면 짐작하지 말고 물어봐 줘. 가장 단순한 방법으로 해 줘. 내가 말한 곳만 고쳐 줘. 끝나면 제대로 되는지 확인하고 결과를 알려 줘.',
    url: 'https://github.com/multica-ai/andrej-karpathy-skills',
    license: 'MIT'
  }
]

const media: Extra[] = [
  {
    name: 'VoiceStudio',
    kind: '앱',
    when: '내 컴퓨터에서 목소리와 더빙을 만들 때',
    adds: '목소리 만들기, 영상 더빙, 받아쓰기, 오디오북을 한곳에서 합니다. 앱을 켜 두면 Claude Code에서도 부를 수 있습니다.',
    watch: '처음 들어 있는 음성 모델 OmniVoice는 돈을 버는 일에 쓸 수 없습니다. 모델마다 조건이 다르니 확인하세요. 남의 목소리는 반드시 허락을 받고 복제하세요.',
    install: { where: '앱을 설치한 다음 터미널에', lines: ['npx skills add debpalash/VoiceStudio --skill voicestudio -a claude-code'] },
    setup: '앱은 원본 페이지에서 받습니다. 윈도우 10과 11, 애플 칩이 든 맥, 리눅스에서 씁니다.',
    ask: '/voicestudio script.txt를 저장해 둔 내 목소리로 읽어 줘. 먼저 첫 문장만 만들어 들려주고, 괜찮다고 하면 나머지도 해 줘.',
    url: 'https://github.com/debpalash/voicestudio',
    license: '앱은 AGPL-3.0, 음성 모델은 따로'
  },
  {
    name: 'Open Design',
    kind: '앱',
    when: '시안, 발표 자료, 화면을 눈으로 보며 만들 때',
    adds: '이미 쓰는 Claude Code나 Codex를 디자인 작업실에 연결합니다. 만든 파일은 내 컴퓨터에 남고 HTML, PDF, PPTX로 내보냅니다.',
    watch: '사용 분석은 동의해야 보내지만, 안전과 오류에 관한 기록은 늘 보낸다고 밝히고 있습니다. 앱과 별도로 유료 클라우드 요금제가 있습니다.',
    setup: '윈도우와 맥용 앱을 원본 페이지에서 받아 Claude Code와 연결합니다. 터미널 명령은 필요 없습니다.',
    ask: '사진 수업을 알리는 한 장짜리 페이지 시안을 세 가지 만들어 줘. 글은 같게 두고 배치와 색만 다르게 해 줘.',
    url: 'https://github.com/nexu-io/open-design',
    license: 'Apache-2.0'
  },
  {
    name: 'HyperFrames',
    kind: 'Skill',
    when: '글자와 도형이 움직이는 영상을 만들 때',
    adds: 'HeyGen이 만들었습니다. 웹 페이지를 만들듯 장면을 짜고 MP4로 뽑습니다. 글자나 시간을 고쳐 다시 뽑기 쉽습니다.',
    watch: '내 컴퓨터에서 뽑는 것은 무료이고 가입도 필요 없습니다. HeyGen의 목소리, 아바타, 클라우드 렌더링에는 계정이 필요합니다. 사용 기록은 npx hyperframes telemetry disable로 끕니다.',
    install: { where: TERMINAL, lines: ['npx skills add heygen-com/hyperframes'] },
    setup: 'Node.js 22.19 이상과 FFmpeg가 필요합니다.',
    ask: 'HyperFrames로 15초짜리 세로 영상을 만들어 줘. 제목이 한 글자씩 나타나고, 마지막 3초에는 날짜와 장소를 보여 줘.',
    url: 'https://github.com/heygen-com/hyperframes',
    license: 'Apache-2.0'
  }
]

export const EXTRAS: ExtraGroup[] = [
  {
    id: 'connect',
    label: 'Blender 연결',
    title: 'AI가 Blender를 직접 움직이게',
    intro: '하는 일이 비슷하니 하나만 고르세요. 아래 다섯 개는 Blender 공식 제품이 아닙니다. Claude 데스크톱 앱을 쓴다면 Blender 개발진이 만든 커넥터부터 보세요. 연결하기 전에 작업을 저장하고 복사본을 여세요. AI가 열린 파일을 바로 바꿉니다.',
    link: { href: 'https://academy.claude.com/tutorials/using-the-blender-connector-in-claude', text: 'Blender 개발진이 만든 커넥터 안내(영어)' },
    items: connect
  },
  {
    id: 'scenes',
    label: '도시, 공간, 얼굴',
    title: '도시, 공간, 얼굴을 3D로',
    intro: '한 가지 장면을 끝까지 만드는 데 맞춘 것들입니다. 준비할 것이 많으니 앞의 Blender Skill에 익숙해진 다음 써 보세요.',
    items: scenes
  },
  {
    id: 'everyday',
    label: '모든 작업',
    title: '무엇을 만들든 도움이 되는 일곱 가지',
    intro: '3D가 아니어도 씁니다. 한꺼번에 깔지 말고 하나씩 써 보며 나에게 맞는지 보세요.',
    items: everyday
  },
  {
    id: 'media',
    label: '목소리, 디자인, 영상',
    title: '목소리, 디자인, 영상을 만들 때',
    intro: 'Claude Code와 함께 쓰는 제작 도구입니다. 앱은 따로 내려받아 설치해야 합니다.',
    items: media
  }
]
