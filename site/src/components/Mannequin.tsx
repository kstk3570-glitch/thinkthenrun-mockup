import { useEffect, useRef, useState } from 'react'
import type * as THREE_TYPE from 'three-r128'

type ThemeKey = 'peach' | 'lavender' | 'mint'
type CamPreset = 'front' | 'face' | 'angle' | 'orbit'
type ViewportMode = 'desktop' | 'tablet' | 'mobile'

type Controls = {
  setStep: (index: number) => void
  applyTheme: (key: ThemeKey) => void
  applyCameraPreset: (preset: CamPreset) => void
  setPlaying: (playing: boolean) => void
  setAutoSeq: (autoSeq: boolean) => void
  setSpeed: (speed: number) => void
}

  // 6.1 뷰포트별 분기: 데스크톱(1024+) 풀 3D, 태블릿(768~1023) 경량 셰이더, 모바일(~767) 3D (성능 최적화 적용)
  function getViewportMode(): ViewportMode {
    if (typeof window === 'undefined') return 'desktop'
    const w = window.innerWidth
    if (w < 768) return 'mobile'
    if (w < 1024) return 'tablet'
    return 'desktop'
  }

const THEME_META: Record<ThemeKey, { primary: string; secondary: string; label: string }> = {
  peach: { primary: '#f472b6', secondary: '#38bdf8', label: '로즈 & 스카이' },
  lavender: { primary: '#a78bfa', secondary: '#fb7185', label: '라벤더 & 코랄' },
  mint: { primary: '#2dd4bf', secondary: '#fb923c', label: '민트 & 피치' }
}

function supportsWebGL() {
  try {
    const probe = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (probe.getContext('webgl2') || probe.getContext('webgl')))
  } catch {
    return false
  }
}

const STEP_LABELS = ['인사 · Welcome', '안내 · Point', '설명 · Explain', '강조 · Highlight']
const CAMERAS: { key: CamPreset; label: string }[] = [
  { key: 'front', label: '정면' },
  { key: 'face', label: '얼굴' },
  { key: 'angle', label: '사선' },
  { key: 'orbit', label: '오빗' }
]

type MannequinProps = {
  stepIndex?: number
  onStepChange?: (index: number) => void
}

export default function Mannequin({ stepIndex: controlledStep, onStepChange }: MannequinProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<Controls | null>(null)
  const onStepChangeRef = useRef(onStepChange)
  useEffect(() => {
    onStepChangeRef.current = onStepChange
  }, [onStepChange])

  const prefersReducedRef = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [viewportMode, setViewportMode] = useState<ViewportMode>(() =>
    typeof window === 'undefined' ? 'desktop' : getViewportMode()
  )
  const [stepIndex, setStepIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedRef.current)
  const [autoSeq, setAutoSeq] = useState(() => !prefersReducedRef.current)
  const [speed, setSpeed] = useState(1)
  const [themeKey, setThemeKey] = useState<ThemeKey>('peach')
  const [camPreset, setCamPreset] = useState<CamPreset>('front')
  const [webglSupported, setWebglSupported] = useState(() =>
    typeof window === 'undefined' ? true : supportsWebGL()
  )

  // 6.1 뷰포트 변경 감지: 데스크톱/태블릿/모바일 분기 (resize + matchMedia)
  useEffect(() => {
    const onResize = () => setViewportMode(getViewportMode())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 6.3 접근성: prefers-reduced-motion 런타임 변경 대응
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => {
      setPlaying(!e.matches)
      setAutoSeq(!e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mountRef.current) return
    if (!supportsWebGL()) {
      setWebglSupported(false)
      return
    }
    
    let THREE: typeof THREE_TYPE;
    let cleanupFn: (() => void) | undefined;
    
    import('three-r128').then((module) => {
      THREE = module;
      const cleanup = (function () {

      const container = mountRef.current as HTMLDivElement;

      const THEMES = {
        peach: {
          primary: '#f472b6',
          secondary: '#38bdf8',
          tertiary: '#fbbf24',
          primaryHex: 0xf472b6,
          secondaryHex: 0x38bdf8,
          tertiaryHex: 0xfbbf24,
          hairHex: 0x5c3627,
          irisHex: 0x3a2419,
          lipHex: 0xe85d7c,
          bgHex: 0xfcf2f6
        },
        lavender: {
          primary: '#a78bfa',
          secondary: '#fb7185',
          tertiary: '#38bdf8',
          primaryHex: 0xa78bfa,
          secondaryHex: 0xfb7185,
          tertiaryHex: 0x38bdf8,
          hairHex: 0x3b2638,
          irisHex: 0x332042,
          lipHex: 0xe14f74,
          bgHex: 0xf5f1ff
        },
        mint: {
          primary: '#2dd4bf',
          secondary: '#fb923c',
          tertiary: '#f472b6',
          primaryHex: 0x2dd4bf,
          secondaryHex: 0xfb923c,
          tertiaryHex: 0xf472b6,
          hairHex: 0x6b3e26,
          irisHex: 0x2c3631,
          lipHex: 0xeb6a6a,
          bgHex: 0xedfbf8
        }
      };

      const STEPS = [
        { key: 'welcome',   label: '인사 · Welcome',   title: 'STEP 01 · WELCOME',   desc: '안녕하세요! 반가워요.',         kpi: '01 / 04', kpiLabel: '안내 시작', bar: 0.25, lookX: 0.0,  lookY: 0.02, browTilt: 0.07, browLift: 0.012, smile: 1.05 },
        { key: 'point',     label: '안내 · Point',     title: 'STEP 02 · GUIDE',     desc: '오른쪽 패널을 확인해 주세요.',   kpi: '96%',     kpiLabel: '이해도',   bar: 0.52, lookX: 0.34, lookY: 0.03, browTilt: 0.02, browLift: 0.008, smile: 0.9 },
        { key: 'explain',   label: '설명 · Explain',   title: 'STEP 03 · EXPLAIN',   desc: '핵심 포인트를 쉽게 알려드려요.', kpi: '3.2x',    kpiLabel: '전달력',   bar: 0.78, lookX: -0.1, lookY: 0.0,  browTilt: 0.05, browLift: 0.011, smile: 0.92 },
        { key: 'highlight', label: '강조 · Highlight', title: 'STEP 04 · COMPLETE',  desc: '모든 안내가 완료되었습니다!',    kpi: '100%',    kpiLabel: '완료율',   bar: 1.0,  lookX: -0.22,lookY: 0.06, browTilt: 0.12, browLift: 0.022, smile: 1.25 }
      ];

      let state = {
        playing: !prefersReducedRef.current,
        autoSeq: !prefersReducedRef.current,
        speed: 1.0,
        stepIndex: 0,
        stepTimer: 0,
        stepDuration: 4.5,
        themeKey: 'peach' as ThemeKey,
        camPreset: 'front' as CamPreset
      };

      // 6.3 접근성: webglcontextlost/contextrestored 복구 핸들러 (dom 정의 후 등록)
      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setWebglSupported(false);
      };
      const handleContextRestored = () => {
        setWebglSupported(true);
        window.location.reload();
      };

      // Scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(THEMES.peach.bgHex);
      scene.fog = new THREE.Fog(THEMES.peach.bgHex, 9, 24);

      const camera = new THREE.PerspectiveCamera(40, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 60);

      // 6.1 뷰포트별 분기: 태블릿은 경량 렌더(픽셀 비율/이펙트 축소), 모바일은 2D/정적 폴백
      const isTablet = viewportMode === 'tablet'
      const isMobile = viewportMode === 'mobile'
      const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTablet ? 1.5 : 2));
      renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      container.appendChild(renderer.domElement);

      // Soft warm beauty lighting
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0xfde2e8, 1.05);
      hemiLight.position.set(0, 10, 0);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfffaf5, 1.08);
      keyLight.position.set(3.2, 5.2, 5.5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.65);
      fillLight.position.set(-4.5, 2.5, 3.5);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xfbcfe8, 0.72);
      rimLight.position.set(0, 3.2, -5.0);
      scene.add(rimLight);

      // Materials
      const skinMat = new THREE.MeshStandardMaterial({
        color: 0xffe0cc,
        roughness: 0.52,
        metalness: 0.02
      });

      const skinWarmMat = new THREE.MeshStandardMaterial({
        color: 0xf7bfa4,
        roughness: 0.62,
        metalness: 0.0
      });

      const hairMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.hairHex,
        roughness: 0.48,
        metalness: 0.06
      });

      const irisMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.irisHex,
        roughness: 0.14,
        metalness: 0.12
      });

      const lipMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.lipHex,
        roughness: 0.36,
        metalness: 0.06
      });

      const accentMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.primaryHex,
        emissive: THEMES.peach.primaryHex,
        emissiveIntensity: 0.46,
        roughness: 0.22,
        metalness: 0.2
      });

      const accentSecondaryMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.secondaryHex,
        emissive: THEMES.peach.secondaryHex,
        emissiveIntensity: 0.42,
        roughness: 0.22,
        metalness: 0.18
      });

      const accentTertiaryMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.tertiaryHex,
        emissive: THEMES.peach.tertiaryHex,
        emissiveIntensity: 0.36,
        roughness: 0.24,
        metalness: 0.18
      });

      const pearlMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.12,
        metalness: 0.25,
        emissive: 0xffe4e6,
        emissiveIntensity: 0.22
      });

      // =====================================================
      // Floating Female Head / Face Only (여자 얼굴 모형)
      // =====================================================
      const headRoot = new THREE.Group();
      headRoot.position.set(0, 1.48, 0);
      scene.add(headRoot);

      // Soft delicate head shape (oval / slightly heart-shaped)
      const headBase = new THREE.Mesh(new THREE.SphereGeometry(0.24, 40, 32), skinMat);
      headBase.scale.set(0.92, 1.06, 0.94);
      headRoot.add(headBase);

      // Soft feminine tapered chin
      const chin = new THREE.Mesh(new THREE.SphereGeometry(0.132, 28, 22), skinMat);
      chin.scale.set(0.96, 0.94, 0.85);
      chin.position.set(0, -0.142, 0.068);
      headRoot.add(chin);

      // Cute ears with pearl drop earrings
      function createEar(side: number) {
        const g = new THREE.Group();
        g.position.set(side * 0.222, -0.008, -0.012);
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.052, 18, 14), skinMat);
        ear.scale.set(0.45, 1.05, 0.78);
        g.add(ear);

        const earInner = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), skinWarmMat);
        earInner.scale.set(0.42, 0.78, 0.62);
        earInner.position.set(side * 0.008, 0, 0.006);
        g.add(earInner);

        // Glowing pearl earring
        const stud = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 14), accentMat);
        stud.position.set(side * 0.006, -0.048, 0.008);
        g.add(stud);

        const drop = new THREE.Mesh(new THREE.SphereGeometry(0.024, 16, 14), pearlMat);
        drop.position.set(side * 0.006, -0.088, 0.008);
        g.add(drop);
        return g;
      }
      headRoot.add(createEar(-1));
      headRoot.add(createEar(1));

      // Delicate cute nose
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.026, 18, 16), skinWarmMat);
      nose.scale.set(0.92, 1.12, 1.25);
      nose.position.set(0, -0.03, 0.232);
      headRoot.add(nose);

      // Soft rosy blush on cheeks
      const blushMat = new THREE.MeshBasicMaterial({
        color: 0xff7aa2,
        transparent: true,
        opacity: 0.44
      });
      function createBlush(side: number) {
        const b = new THREE.Mesh(new THREE.CircleGeometry(0.048, 24), blushMat);
        b.scale.set(1.18, 0.85, 1);
        b.position.set(side * 0.125, -0.056, 0.194);
        b.rotation.y = side * 0.54;
        return b;
      }
      headRoot.add(createBlush(-1));
      headRoot.add(createBlush(1));

      // Large expressive feminine eyes with eyelashes & double catchlights
      const scleraMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.02 });
      const highlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

      function createEye(side: number) {
        const eyeSocket = new THREE.Group();
        eyeSocket.position.set(side * 0.084, 0.016, 0.208);
        eyeSocket.rotation.y = side * 0.22;

        const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.044, 22, 18), scleraMat);
        sclera.scale.set(1.02, 1.12, 0.55);
        eyeSocket.add(sclera);

        const pupilGroup = new THREE.Group();
        pupilGroup.position.set(0, 0, 0.022);
        eyeSocket.add(pupilGroup);

        const iris = new THREE.Mesh(new THREE.SphereGeometry(0.027, 18, 16), irisMat);
        iris.scale.set(1.0, 1.08, 0.45);
        pupilGroup.add(iris);

        const innerPupil = new THREE.Mesh(
          new THREE.SphereGeometry(0.014, 14, 12),
          new THREE.MeshBasicMaterial({ color: 0x0f172a })
        );
        innerPupil.position.set(0, 0, 0.008);
        innerPupil.scale.set(1, 1.05, 0.4);
        pupilGroup.add(innerPupil);

        // Big & tiny sparkle catchlights
        const catch1 = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 12, 12), highlightMat);
        catch1.position.set(0.009, 0.012, 0.012);
        pupilGroup.add(catch1);

        const catch2 = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 10, 10), highlightMat);
        catch2.position.set(-0.008, -0.009, 0.012);
        pupilGroup.add(catch2);

        // Delicate upper eyelash arc + subtle winged outer tip
        const lash = new THREE.Mesh(
          new THREE.TorusGeometry(0.045, 0.0068, 10, 24, Math.PI * 0.88),
          hairMat
        );
        lash.position.set(0, 0.007, 0.015);
        lash.rotation.z = Math.PI * 0.06;
        eyeSocket.add(lash);

        const wing = new THREE.Mesh(
          new THREE.ConeGeometry(0.008, 0.026, 8),
          hairMat
        );
        wing.position.set(side * 0.044, 0.018, 0.014);
        wing.rotation.z = -side * 1.1;
        eyeSocket.add(wing);

        headRoot.add(eyeSocket);
        return { eyeSocket, pupilGroup };
      }

      const leftEye = createEye(-1);
      const rightEye = createEye(1);

      // Soft arched feminine eyebrows
      function createBrow(side: number) {
        const brow = new THREE.Mesh(
          new THREE.TorusGeometry(0.062, 0.0062, 8, 20, Math.PI * 0.56),
          hairMat
        );
        brow.position.set(side * 0.086, 0.036, 0.212);
        brow.rotation.y = side * 0.22;
        brow.rotation.z = Math.PI * 0.22 - side * 0.06;
        headRoot.add(brow);
        return brow;
      }
      const leftBrow = createBrow(-1);
      const rightBrow = createBrow(1);

      // Rosy smiling feminine lips
      const mouthPivot = new THREE.Group();
      mouthPivot.position.set(0, -0.102, 0.208);
      headRoot.add(mouthPivot);

      const mouth = new THREE.Mesh(
        new THREE.TorusGeometry(0.052, 0.011, 12, 28, Math.PI * 0.78),
        lipMat
      );
      mouth.rotation.z = Math.PI * 1.11;
      mouth.position.set(0, 0.028, 0.01);
      mouthPivot.add(mouth);

      // Subtle glossy lip highlight
      const lipGloss = new THREE.Mesh(
        new THREE.SphereGeometry(0.011, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xffd1dc, transparent: true, opacity: 0.7 })
      );
      lipGloss.scale.set(1.6, 0.55, 0.5);
      lipGloss.position.set(0.006, -0.024, 0.02);
      mouthPivot.add(lipGloss);

      // Stylish Feminine Wavy Bob Hair (strictly behind & above face!)
      const hairGroup = new THREE.Group();
      headRoot.add(hairGroup);

      // Back crown hair cap (front edge stops at z = +0.109, well behind z=+0.226 face!)
      const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.255, 36, 26), hairMat);
      hairCap.scale.set(1.02, 0.94, 0.8);
      hairCap.position.set(0, 0.085, -0.095);
      hairGroup.add(hairCap);

      // Full flowing back hair
      const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.245, 30, 24), hairMat);
      hairBack.scale.set(1.04, 1.32, 0.76);
      hairBack.position.set(0, -0.065, -0.115);
      hairGroup.add(hairBack);

      // Soft top crown volume above forehead
      const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.23, 30, 20), hairMat);
      hairTop.scale.set(1.0, 0.48, 0.82);
      hairTop.position.set(0, 0.215, -0.02);
      hairGroup.add(hairTop);

      // High side-swept bangs framing the forehead well ABOVE the eyebrows
      const bangConfigs = [
        { x: -0.125, y: 0.185, z: 0.125, sx: 0.095, sy: 0.056, sz: 0.072, rz: 0.48 },
        { x: -0.025, y: 0.212, z: 0.142, sx: 0.108, sy: 0.052, sz: 0.075, rz: 0.2 },
        { x: 0.088,  y: 0.195, z: 0.132, sx: 0.102, sy: 0.056, sz: 0.072, rz: -0.28 },
        { x: 0.17,   y: 0.142, z: 0.088, sx: 0.074, sy: 0.082, sz: 0.068, rz: -0.42 }
      ];
      bangConfigs.forEach(c => {
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), hairMat);
        tuft.scale.set(c.sx, c.sy, c.sz);
        tuft.position.set(c.x, c.y, c.z);
        tuft.rotation.z = c.rz;
        hairGroup.add(tuft);
      });

      // Flowing side hair waves framing left & right of cheeks
      [-1, 1].forEach(side => {
        const upperWave = new THREE.Mesh(new THREE.SphereGeometry(0.088, 20, 16), hairMat);
        upperWave.scale.set(0.68, 1.85, 0.96);
        upperWave.position.set(side * 0.235, 0.025, -0.015);
        upperWave.rotation.z = -side * 0.12;
        hairGroup.add(upperWave);

        const lowerCurl = new THREE.Mesh(new THREE.SphereGeometry(0.098, 20, 16), hairMat);
        lowerCurl.scale.set(0.82, 1.35, 0.92);
        lowerCurl.position.set(side * 0.228, -0.175, -0.045);
        lowerCurl.rotation.z = side * 0.18;
        hairGroup.add(lowerCurl);
      });

      // Cute glowing hairpin accent
      const hairClip = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.02, 0.018), accentSecondaryMat);
      hairClip.position.set(-0.145, 0.155, 0.175);
      hairClip.rotation.z = 0.48;
      hairClip.rotation.y = -0.5;
      hairGroup.add(hairClip);

      // Graceful Neck & Minimalist Floating Shoulders/Bust connecting face to hands
      const bustGroup = new THREE.Group();
      scene.add(bustGroup);

      // Smooth slender neck joining headBase smoothly to collarbone
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 0.28, 24), skinMat);
      neck.position.set(0, 1.24, -0.015);
      bustGroup.add(neck);

      // Soft collarbone/shoulder skin curve
      const collarBone = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 20), skinMat);
      collarBone.scale.set(1.22, 0.42, 0.56);
      collarBone.position.set(0, 1.09, -0.015);
      bustGroup.add(collarBone);

      // Minimalist curved pastel-accented neckline top (tapers gracefully to floating base)
      const topMat = new THREE.MeshStandardMaterial({
        color: THEMES.peach.primaryHex,
        roughness: 0.42,
        metalness: 0.04,
        transparent: true,
        opacity: 0.94
      });
      const bustTop = new THREE.Mesh(new THREE.SphereGeometry(0.235, 32, 24), topMat);
      bustTop.scale.set(1.06, 0.92, 0.62);
      bustTop.position.set(0, 0.99, -0.015);
      bustGroup.add(bustTop);

      // Delicate collar trim arc
      const neckTrim = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.011, 10, 32), pearlMat);
      neckTrim.rotation.x = Math.PI / 2 + 0.14;
      neckTrim.position.set(0, 1.135, 0.01);
      bustGroup.add(neckTrim);

      // Soft glowing aura ring floating subtly beneath the tapered bust
      const haloRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.008, 10, 64),
        new THREE.MeshBasicMaterial({ color: THEMES.peach.primaryHex, transparent: true, opacity: 0.45 })
      );
      haloRing.rotation.x = Math.PI / 2;
      haloRing.position.set(0, 0.84, 0);
      scene.add(haloRing);

      // Dynamic 2-bone IK arm builder connecting shoulder seamlessly to wrist
      const UP_VEC = new THREE.Vector3(0, 1, 0);
      const UPPER_LEN = 0.28;
      const FORE_LEN = 0.28;

      function createIKArm(side: number) {
        const shoulderAnchor = new THREE.Vector3(side * 0.245, 1.085, -0.015);

        const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 18, 16), skinMat);
        shoulderCap.position.copy(shoulderAnchor);
        bustGroup.add(shoulderCap);

        const upperMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.044, 0.052, UPPER_LEN, 18),
          skinMat
        );
        scene.add(upperMesh);

        const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 14), skinMat);
        scene.add(elbowJoint);

        const foreMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.036, 0.043, FORE_LEN, 18),
          skinMat
        );
        scene.add(foreMesh);

        return { side, shoulderAnchor, upperMesh, elbowJoint, foreMesh };
      }

      const leftIKArm = createIKArm(-1);
      const rightIKArm = createIKArm(1);

      const _dir = new THREE.Vector3();
      const _mid = new THREE.Vector3();
      const _axis = new THREE.Vector3();
      const _elbow = new THREE.Vector3();
      const _wrist = new THREE.Vector3();
      const _pole = new THREE.Vector3();
      const _proj = new THREE.Vector3();
      const _handDown = new THREE.Vector3();

      function updateIKArm(arm: any, handPivot: any, bustOffsetY: number) {
        const S = arm.shoulderAnchor.clone();
        S.y += bustOffsetY;

        // Compute wrist world point slightly below the hand palm center
        _handDown.set(0, -0.095, 0).applyQuaternion(handPivot.quaternion);
        _wrist.copy(handPivot.position).add(_handDown);

        _dir.subVectors(_wrist, S);
        const rawDist = _dir.length();
        const maxReach = UPPER_LEN + FORE_LEN - 0.008;
        const dist = Math.max(0.14, Math.min(maxReach, rawDist));
        _dir.normalize();

        // Law of cosines for natural elbow bend
        const cosA = Math.max(-1, Math.min(1, (UPPER_LEN * UPPER_LEN + dist * dist - FORE_LEN * FORE_LEN) / (2 * UPPER_LEN * dist)));
        const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

        // Pole vector pulls elbows gently outward & slightly down/back
        _pole.set(arm.side * 0.9, -0.55, -0.45);
        _proj.copy(_dir).multiplyScalar(_pole.dot(_dir));
        _axis.subVectors(_pole, _proj).normalize();

        _elbow.copy(S)
          .addScaledVector(_dir, cosA * UPPER_LEN)
          .addScaledVector(_axis, sinA * UPPER_LEN);

        // Place upper arm segment (S -> E)
        _mid.addVectors(S, _elbow).multiplyScalar(0.5);
        arm.upperMesh.position.copy(_mid);
        const upperVec = _elbow.clone().sub(S);
        const uLen = upperVec.length();
        arm.upperMesh.scale.set(1, uLen / UPPER_LEN, 1);
        arm.upperMesh.quaternion.setFromUnitVectors(UP_VEC, upperVec.normalize());

        // Place elbow joint sphere
        arm.elbowJoint.position.copy(_elbow);

        // Place forearm segment (E -> W)
        _mid.addVectors(_elbow, _wrist).multiplyScalar(0.5);
        arm.foreMesh.position.copy(_mid);
        const foreVec = _wrist.clone().sub(_elbow);
        const fLen = foreVec.length();
        arm.foreMesh.scale.set(1, fLen / FORE_LEN, 1);
        arm.foreMesh.quaternion.setFromUnitVectors(UP_VEC, foreVec.normalize());

        // Keep shoulder cap anchored smoothly
        // (shoulder cap is first child? No, stored on bustGroup via bustOffsetY)
      }

      // =====================================================
      // Expressive Floating Hands Only (우아한 플로팅 손)
      // =====================================================
      function createFloatingHand(side: number) {
        const handPivot = new THREE.Group();

        // Slender sculpted palm
        const palm = new THREE.Mesh(new THREE.SphereGeometry(0.088, 22, 18), skinMat);
        palm.scale.set(0.88, 1.05, 0.42);
        handPivot.add(palm);

        // Soft rounded wrist cuff ring
        const wristRing = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.009, 10, 28), accentMat);
        wristRing.rotation.x = Math.PI / 2;
        wristRing.position.y = -0.105;
        handPivot.add(wristRing);

        // 4 slender fingers
        const fingerSpecs = [
          { x: -0.052, y: 0.105, len: 0.082, r: 0.017, name: 'pinky' },
          { x: -0.018, y: 0.125, len: 0.105, r: 0.018, name: 'ring' },
          { x:  0.018, y: 0.132, len: 0.112, r: 0.019, name: 'middle' },
          { x:  0.052, y: 0.118, len: 0.098, r: 0.018, name: 'index' }
        ];
        const fingers: Record<string, any> = {};
        fingerSpecs.forEach(spec => {
          const fPivot = new THREE.Group();
          fPivot.position.set(side === 1 ? -spec.x : spec.x, spec.y - 0.032, 0);

          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(spec.r * 0.85, spec.r, spec.len, 14), skinMat);
          cyl.position.y = spec.len / 2;
          fPivot.add(cyl);

          const tip = new THREE.Mesh(new THREE.SphereGeometry(spec.r * 0.85, 12, 10), skinMat);
          tip.position.y = spec.len;
          fPivot.add(tip);

          // Delicate painted nail hint
          const nail = new THREE.Mesh(new THREE.SphereGeometry(spec.r * 0.56, 10, 8), lipMat);
          nail.scale.set(0.85, 1.15, 0.35);
          nail.position.set(0, spec.len - 0.008, spec.r * 0.72);
          fPivot.add(nail);

          handPivot.add(fPivot);
          fingers[spec.name] = fPivot;
        });

        // Thumb
        const thumbPivot = new THREE.Group();
        thumbPivot.position.set(-side * 0.082, -0.008, 0.012);
        thumbPivot.rotation.z = side * 0.72;
        const thumbCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.078, 14), skinMat);
        thumbCyl.position.y = 0.038;
        thumbPivot.add(thumbCyl);
        const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), skinMat);
        thumbTip.position.y = 0.076;
        thumbPivot.add(thumbTip);
        handPivot.add(thumbPivot);

        scene.add(handPivot);
        return { handPivot, fingers, thumbPivot };
      }

      const leftHand = createFloatingHand(-1);
      const rightHand = createFloatingHand(1);

      // Vibrant Floating Holographic UI Panels
      const mainCanvas = document.createElement('canvas');
      mainCanvas.width = 512;
      mainCanvas.height = 300;
      const mainCtx = mainCanvas.getContext('2d')!;
      const mainTex = new THREE.CanvasTexture(mainCanvas);

      function roundRect(ctx: any, x: number, y: number, w: number, h: number, r: number) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      }

      function drawMainPanel(time: number) {
        const theme = THEMES[state.themeKey];
        const step = STEPS[state.stepIndex];
        const ctx = mainCtx;
        ctx.clearRect(0, 0, 512, 300);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        roundRect(ctx, 8, 8, 496, 284, 24);
        ctx.fill();

        const grad = ctx.createLinearGradient(0, 0, 512, 300);
        grad.addColorStop(0, theme.primary);
        grad.addColorStop(0.55, theme.secondary);
        grad.addColorStop(1, theme.tertiary);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 5;
        roundRect(ctx, 8, 8, 496, 284, 24);
        ctx.stroke();

        ctx.fillStyle = theme.primary;
        roundRect(ctx, 32, 30, 224, 30, 15);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 15px sans-serif';
        ctx.fillText(step.title, 48, 50);

        ctx.fillStyle = '#0f172a';
        ctx.font = '800 26px sans-serif';
        ctx.fillText(step.desc, 34, 102);

        const bars = 10;
        const startX = 36;
        const baseY = 216;
        const palette = [theme.primary, theme.secondary, theme.tertiary];
        for (let i = 0; i < bars; i++) {
          const wave = Math.sin(time * 3.1 + i * 0.65) * 0.5 + 0.5;
          const h = 26 + wave * 68 * (0.5 + 0.5 * step.bar);
          ctx.fillStyle = palette[i % palette.length];
          ctx.globalAlpha = 0.9;
          roundRect(ctx, startX + i * 44, baseY - h, 28, h, 8);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
        roundRect(ctx, 34, 244, 444, 15, 7.5);
        ctx.fill();
        ctx.fillStyle = grad;
        roundRect(ctx, 34, 244, 444 * step.bar, 15, 7.5);
        ctx.fill();

        mainTex.needsUpdate = true;
      }

      const kpiCanvas = document.createElement('canvas');
      kpiCanvas.width = 280;
      kpiCanvas.height = 170;
      const kpiCtx = kpiCanvas.getContext('2d')!;
      const kpiTex = new THREE.CanvasTexture(kpiCanvas);

      function drawKpiPanel() {
        const theme = THEMES[state.themeKey];
        const step = STEPS[state.stepIndex];
        const ctx = kpiCtx;
        ctx.clearRect(0, 0, 280, 170);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        roundRect(ctx, 6, 6, 268, 158, 22);
        ctx.fill();

        const grad = ctx.createLinearGradient(0, 0, 280, 170);
        grad.addColorStop(0, theme.secondary);
        grad.addColorStop(1, theme.primary);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 4.5;
        roundRect(ctx, 6, 6, 268, 158, 22);
        ctx.stroke();

        ctx.fillStyle = '#475569';
        ctx.font = '700 18px sans-serif';
        ctx.fillText(step.kpiLabel, 28, 48);

        ctx.fillStyle = theme.primary;
        ctx.font = '800 52px sans-serif';
        ctx.fillText(step.kpi, 28, 118);

        kpiTex.needsUpdate = true;
      }

      const mainPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(1.42, 0.83),
        new THREE.MeshBasicMaterial({ map: mainTex, transparent: true, side: THREE.DoubleSide })
      );
      mainPanel.position.set(1.26, 1.52, -0.08);
      mainPanel.rotation.y = -0.34;
      scene.add(mainPanel);

      const kpiPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.78, 0.47),
        new THREE.MeshBasicMaterial({ map: kpiTex, transparent: true, side: THREE.DoubleSide })
      );
      kpiPanel.position.set(-1.12, 1.66, -0.08);
      kpiPanel.rotation.y = 0.36;
      scene.add(kpiPanel);

      // Orbiting rings around the floating face & hands
      const orbitGroup = new THREE.Group();
      orbitGroup.position.y = 1.48;
      scene.add(orbitGroup);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.012, 12, 100),
        new THREE.MeshBasicMaterial({ color: THEMES.peach.primaryHex, transparent: true, opacity: 0.42 })
      );
      ring1.rotation.x = Math.PI * 0.44;
      ring1.rotation.y = 0.22;
      orbitGroup.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.42, 0.009, 12, 100),
        new THREE.MeshBasicMaterial({ color: THEMES.peach.secondaryHex, transparent: true, opacity: 0.35 })
      );
      ring2.rotation.x = -Math.PI * 0.38;
      ring2.rotation.y = -0.3;
      orbitGroup.add(ring2);

      // Glowing directional arrows pointing from right hand to main panel
      const arrowGroup = new THREE.Group();
      scene.add(arrowGroup);
      const arrows: any[] = [];
      const arrowMats = [accentMat, accentSecondaryMat, accentTertiaryMat];

      function createArrow(mat: any) {
        const g = new THREE.Group();
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 12), mat);
        shaft.rotation.z = -Math.PI / 2;
        shaft.position.x = -0.04;
        g.add(shaft);
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.11, 14), mat);
        head.rotation.z = -Math.PI / 2;
        head.position.x = 0.065;
        g.add(head);
        return g;
      }

      for (let i = 0; i < 3; i++) {
        const arrow = createArrow(arrowMats[i % 3]);
        arrowGroup.add(arrow);
        arrows.push(arrow);
      }

      // Sparkle floating shapes
      const particleGroup = new THREE.Group();
      scene.add(particleGroup);
      const particles: any[] = [];
      const shapes = [
        new THREE.OctahedronGeometry(0.042, 0),
        new THREE.SphereGeometry(0.032, 14, 12),
        new THREE.TorusGeometry(0.034, 0.012, 10, 20)
      ];
      for (let i = 0; i < 18; i++) {
        const p = new THREE.Mesh(shapes[i % 3], arrowMats[i % 3]);
        const angle = (i / 18) * Math.PI * 2;
        const radius = 0.85 + (i % 3) * 0.35;
        p.userData = {
          angle,
          radius,
          yBase: 1.05 + (i % 5) * 0.24,
          speed: 0.28 + (i % 4) * 0.08,
          bob: i * 1.15
        };
        particleGroup.add(p);
        particles.push(p);
      }

      // Smooth Orbit Camera
      const camCtrl = {
        theta: 0.08,
        phi: 1.5,
        radius: 3.35,
        targetTheta: 0.08,
        targetPhi: 1.5,
        targetRadius: 3.35,
        targetY: 1.34,
        currentY: 1.34,
        isDragging: false,
        lastX: 0,
        lastY: 0,
        autoOrbit: false
      };

      function applyCameraPreset(preset: CamPreset) {
        state.camPreset = preset;
        camCtrl.autoOrbit = preset === 'orbit';
        if (preset === 'front') {
          camCtrl.targetTheta = 0.06;
          camCtrl.targetPhi = 1.5;
          camCtrl.targetRadius = 3.35;
          camCtrl.targetY = 1.34;
        } else if (preset === 'face') {
          camCtrl.targetTheta = 0.04;
          camCtrl.targetPhi = 1.52;
          camCtrl.targetRadius = 1.45;
          camCtrl.targetY = 1.48;
        } else if (preset === 'angle') {
          camCtrl.targetTheta = 0.62;
          camCtrl.targetPhi = 1.4;
          camCtrl.targetRadius = 3.2;
          camCtrl.targetY = 1.34;
        } else if (preset === 'orbit') {
          camCtrl.targetPhi = 1.42;
          camCtrl.targetRadius = 3.3;
          camCtrl.targetY = 1.34;
        }
        setCamPreset(preset);
      }

      const dom = renderer.domElement;

      // 6.3 접근성: webglcontextlost/contextrestored 복구 핸들러 (dom 정의 후 등록)
      dom.addEventListener('webglcontextlost', handleContextLost as EventListener);
      dom.addEventListener('webglcontextrestored', handleContextRestored as EventListener);

      dom.addEventListener('pointerdown', (e: PointerEvent) => {
        camCtrl.isDragging = true;
        camCtrl.autoOrbit = false;
        camCtrl.lastX = e.clientX;
        camCtrl.lastY = e.clientY;
        dom.setPointerCapture(e.pointerId);
      });

      dom.addEventListener('pointermove', (e: PointerEvent) => {
        if (!camCtrl.isDragging) return;
        const dx = e.clientX - camCtrl.lastX;
        const dy = e.clientY - camCtrl.lastY;
        camCtrl.lastX = e.clientX;
        camCtrl.lastY = e.clientY;
        camCtrl.targetTheta -= dx * 0.007;
        camCtrl.targetPhi = Math.max(0.55, Math.min(1.85, camCtrl.targetPhi - dy * 0.006));
      });

      dom.addEventListener('pointerup', (e: PointerEvent) => {
        camCtrl.isDragging = false;
        if (dom.hasPointerCapture(e.pointerId)) {
          dom.releasePointerCapture(e.pointerId);
        }
      });

      dom.addEventListener('wheel', (e: WheelEvent) => {
        e.preventDefault();
        camCtrl.targetRadius = Math.max(1.15, Math.min(7.5, camCtrl.targetRadius + e.deltaY * 0.003));
      }, { passive: false });

      function applyTheme(key: ThemeKey) {
        state.themeKey = key;
        const t = THEMES[key];
        setThemeKey(key);
        scene.background.setHex(t.bgHex);
        scene.fog.color.setHex(t.bgHex);
        hairMat.color.setHex(t.hairHex);
        irisMat.color.setHex(t.irisHex);
        lipMat.color.setHex(t.lipHex);
        accentMat.color.setHex(t.primaryHex);
        accentMat.emissive.setHex(t.primaryHex);
        accentSecondaryMat.color.setHex(t.secondaryHex);
        accentSecondaryMat.emissive.setHex(t.secondaryHex);
        accentTertiaryMat.color.setHex(t.tertiaryHex);
        accentTertiaryMat.emissive.setHex(t.tertiaryHex);
        topMat.color.setHex(t.primaryHex);
        ring1.material.color.setHex(t.primaryHex);
        ring2.material.color.setHex(t.secondaryHex);
        haloRing.material.color.setHex(t.primaryHex);
        drawKpiPanel();
        drawMainPanel(elapsed);
      }

      function setStep(idx: number) {
        state.stepIndex = idx;
        state.stepTimer = 0;
        setStepIndex(idx);
        onStepChangeRef.current?.(idx);
        drawKpiPanel();
      }

      controlsRef.current = {
        setStep,
        applyTheme,
        applyCameraPreset,
        setPlaying: (v: boolean) => { state.playing = v; setPlaying(v); },
        setAutoSeq: (v: boolean) => { state.autoSeq = v; setAutoSeq(v); },
        setSpeed: (v: number) => { state.speed = v; setSpeed(v); }
      };

      const resizeObserver = new ResizeObserver(() => {
        const w = container.clientWidth || 1;
        const h = container.clientHeight || 1;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      function lerp(a: number, b: number, t: number) {
        return a + (b - a) * t;
      }

      function getTargets(stepIdx: number, t: number) {
        const hover = Math.sin(t * 2.0) * 0.03;
        if (stepIdx === 0) {
          // 인사: 오른손 얼굴 옆에서 살랑살랑 인사
          return {
            head: { x: -0.04, y: Math.sin(t * 1.4) * 0.14, z: -0.07 },
            lh: { x: -0.38, y: 1.02 + hover, z: 0.26, rx: -0.35, ry: 0.28, rz: 0.22, curl: 0.22, point: false },
            rh: { x: 0.42 + Math.sin(t * 5.2) * 0.04, y: 1.42 + hover * 0.6, z: 0.24, rx: -0.1, ry: -0.18, rz: -0.22 + Math.sin(t * 5.2) * 0.24, curl: 0.08, point: false }
          };
        } else if (stepIdx === 1) {
          // 안내: 오른손으로 오른쪽 메인 홀로그램 패널을 가리킴
          return {
            head: { x: -0.02, y: 0.28, z: -0.02 },
            lh: { x: -0.38, y: 1.02 + hover, z: 0.22, rx: -0.32, ry: 0.32, rz: 0.2, curl: 0.26, point: false },
            rh: { x: 0.52 + Math.sin(t * 2.8) * 0.03, y: 1.28 + hover * 0.5, z: 0.28, rx: -0.22, ry: -0.32, rz: -1.08, curl: 0.85, point: true }
          };
        } else if (stepIdx === 2) {
          // 설명: 양손을 자연스럽게 펼치며 대화하듯 제스처
          return {
            head: { x: -0.02, y: Math.sin(t * 1.2) * 0.18, z: Math.sin(t * 1.5) * 0.05 },
            lh: { x: -0.4 - Math.sin(t * 2.6) * 0.04, y: 1.12 + Math.cos(t * 2.6) * 0.035, z: 0.32, rx: -0.45, ry: 0.38, rz: 0.32, curl: 0.16, point: false },
            rh: { x: 0.4 + Math.sin(t * 2.6) * 0.04, y: 1.12 - Math.cos(t * 2.6) * 0.035, z: 0.32, rx: -0.45, ry: -0.38, rz: -0.32, curl: 0.16, point: false }
          };
        }
        // 강조: 양손을 기쁘게 들어 올려 강조
        return {
          head: { x: -0.06, y: -0.14 + Math.sin(t * 1.8) * 0.08, z: 0.06 },
          lh: { x: -0.44, y: 1.44 + Math.abs(Math.sin(t * 2.8)) * 0.04, z: 0.26, rx: -0.15, ry: 0.22, rz: 0.35, curl: 0.06, point: false },
          rh: { x: 0.44, y: 1.44 + Math.abs(Math.sin(t * 2.8)) * 0.04, z: 0.26, rx: -0.15, ry: -0.22, rz: -0.35, curl: 0.06, point: false }
        };
      }

      let lastTime = performance.now();
      let elapsed = 0;
      let lastDraw = 0;
      let blinkTimer = 2.2;
      let blinkProgress = 0;

      // Initial placement
      leftHand.handPivot.position.set(-0.42, 1.18, 0.22);
      rightHand.handPivot.position.set(0.44, 1.56, 0.26);

      drawKpiPanel();
      drawMainPanel(0);

      let rafId = 0;

      function animate(now: number) {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (state.playing) {
          elapsed += dt * state.speed;
          if (state.autoSeq) {
            state.stepTimer += dt * state.speed;
            if (state.stepTimer >= state.stepDuration) {
              setStep((state.stepIndex + 1) % STEPS.length);
            }
          }
          blinkTimer -= dt;
          if (blinkTimer <= 0) {
            blinkProgress += dt * 7.8;
            if (blinkProgress >= Math.PI) {
              blinkProgress = 0;
              blinkTimer = 2.4 + Math.random() * 2.2;
            }
          }
        }

        const k = 1 - Math.exp(-dt * 6.5);
        const targets = getTargets(state.stepIndex, elapsed);
        const step = STEPS[state.stepIndex];

        // Hovering female head
        headRoot.position.y = 1.48 + Math.sin(elapsed * 2.0) * 0.035;
        headRoot.rotation.x = lerp(headRoot.rotation.x, targets.head.x, k);
        headRoot.rotation.y = lerp(headRoot.rotation.y, targets.head.y, k);
        headRoot.rotation.z = lerp(headRoot.rotation.z, targets.head.z, k);

        // Eye blink & gaze
        const eyeScaleY = Math.max(0.08, 1 - Math.sin(blinkProgress) * 0.94);
        leftEye.eyeSocket.scale.y = eyeScaleY;
        rightEye.eyeSocket.scale.y = eyeScaleY;

        const gazeX = step.lookX * 0.014;
        const gazeY = step.lookY * 0.012;
        leftEye.pupilGroup.position.x = lerp(leftEye.pupilGroup.position.x, gazeX, k);
        leftEye.pupilGroup.position.y = lerp(leftEye.pupilGroup.position.y, gazeY, k);
        rightEye.pupilGroup.position.x = lerp(rightEye.pupilGroup.position.x, gazeX, k);
        rightEye.pupilGroup.position.y = lerp(rightEye.pupilGroup.position.y, gazeY, k);

        // Eyebrows & mouth expression
        leftBrow.position.y = lerp(leftBrow.position.y, 0.036 + step.browLift, k);
        rightBrow.position.y = lerp(rightBrow.position.y, 0.036 + step.browLift, k);
        leftBrow.rotation.z = lerp(leftBrow.rotation.z, Math.PI * 0.22 + step.browTilt, k);
        rightBrow.rotation.z = lerp(rightBrow.rotation.z, Math.PI * 0.22 - step.browTilt, k);

        const talkPulse = 1 + Math.abs(Math.sin(elapsed * 5.2)) * (state.stepIndex === 2 ? 0.34 : 0.14);
        mouth.scale.set(lerp(mouth.scale.x, step.smile, k), talkPulse, 1);

        // Smooth floating hands
        function updateHand(hand: any, tgt: any) {
          hand.handPivot.position.x = lerp(hand.handPivot.position.x, tgt.x, k);
          hand.handPivot.position.y = lerp(hand.handPivot.position.y, tgt.y, k);
          hand.handPivot.position.z = lerp(hand.handPivot.position.z, tgt.z, k);
          hand.handPivot.rotation.x = lerp(hand.handPivot.rotation.x, tgt.rx, k);
          hand.handPivot.rotation.y = lerp(hand.handPivot.rotation.y, tgt.ry, k);
          hand.handPivot.rotation.z = lerp(hand.handPivot.rotation.z, tgt.rz, k);
          Object.keys(hand.fingers).forEach(name => {
            const targetCurl = (tgt.point && name === 'index') ? 0.02 : tgt.curl;
            hand.fingers[name].rotation.x = lerp(hand.fingers[name].rotation.x, targetCurl, k);
          });
        }
        updateHand(leftHand, targets.lh);
        updateHand(rightHand, targets.rh);

        // Synchronize neck/shoulders float and update natural IK arms connecting face to hands
        const bobY = Math.sin(elapsed * 2.0) * 0.025;
        bustGroup.position.y = bobY;
        updateIKArm(leftIKArm, leftHand.handPivot, bobY);
        updateIKArm(rightIKArm, rightHand.handPivot, bobY);

        // Subtle aura ring pulse
        haloRing.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.06);

        // Floating panels
        mainPanel.position.y = 1.52 + Math.sin(elapsed * 1.5) * 0.045;
        kpiPanel.position.y = 1.66 + Math.cos(elapsed * 1.8) * 0.04;

        if (now - lastDraw > 40) {
          drawMainPanel(elapsed);
          lastDraw = now;
        }

        // Orbiting rings
        ring1.rotation.z = elapsed * 0.45;
        ring2.rotation.z = -elapsed * 0.32;

        // Directional arrows flowing toward main panel
        arrows.forEach((arrow, i) => {
          const phase = ((elapsed * 0.68 + i / arrows.length) % 1);
          const x = lerp(0.45, 0.92, phase);
          const y = 1.46 + Math.sin(phase * Math.PI) * 0.1;
          const z = lerp(0.22, 0.06, phase);
          arrow.position.set(x, y, z);
          arrow.rotation.z = Math.cos(phase * Math.PI) * 0.2;
          arrow.scale.setScalar(0.65 + Math.sin(phase * Math.PI) * 0.42);
        });

        // Floating sparkles
        particles.forEach(p => {
          const d = p.userData;
          const a = d.angle + elapsed * d.speed;
          p.position.set(
            Math.cos(a) * d.radius,
            d.yBase + Math.sin(elapsed * 1.7 + d.bob) * 0.12,
            Math.sin(a) * d.radius
          );
          p.rotation.x = elapsed * 0.9 + d.bob;
          p.rotation.y = elapsed * 0.7;
        });

        // Camera smooth update
        if (camCtrl.autoOrbit && state.playing) {
          camCtrl.targetTheta += dt * 0.38 * state.speed;
        }
        const ck = 1 - Math.exp(-dt * 5.0);
        camCtrl.theta = lerp(camCtrl.theta, camCtrl.targetTheta, ck);
        camCtrl.phi = lerp(camCtrl.phi, camCtrl.targetPhi, ck);
        camCtrl.radius = lerp(camCtrl.radius, camCtrl.targetRadius, ck);
        camCtrl.currentY = lerp(camCtrl.currentY, camCtrl.targetY, ck);

        camera.position.set(
          Math.sin(camCtrl.theta) * Math.sin(camCtrl.phi) * camCtrl.radius,
          camCtrl.currentY + Math.cos(camCtrl.phi) * camCtrl.radius * 0.5,
          Math.cos(camCtrl.theta) * Math.sin(camCtrl.phi) * camCtrl.radius
        );
        camera.lookAt(0, camCtrl.currentY, 0);

        renderer.render(scene, camera);
      }

      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        dom.removeEventListener('webglcontextlost', handleContextLost as EventListener);
        dom.removeEventListener('webglcontextrestored', handleContextRestored as EventListener);
        renderer.dispose();
        container.innerHTML = '';
      };
        })();
        cleanupFn = cleanup;
    });
    
    return () => {
      cleanupFn?.();
    };
  }, [])

  useEffect(() => {
    if (controlledStep == null) return
    controlsRef.current?.setStep(controlledStep)
  }, [controlledStep])

  const theme = THEME_META[themeKey]
  const stepLabel = STEP_LABELS[stepIndex]

  if (!webglSupported) {
    return (
      <div
        className="relative w-full overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-rose-50 via-white to-sky-50 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)]"
        style={{ height: 'clamp(420px, 72vh, 680px)' }}
      >
        <div className="grid h-full place-items-center text-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">3D Guide</p>
            <p className="mt-3 text-lg font-extrabold leading-snug text-ink">이 브라우저에서는 3D 뷰어를 표시할 수 없습니다.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              인사 → 안내 → 설명 → 강조 단계를 순서대로 확인하세요.
            </p>
            <a
              href={`${import.meta.env.BASE_URL}mannequin.html`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-ink"
            >
              3D 가이드 열기
            </a>
          </div>
        </div>
      </div>
    )
  }

  // 6.1 모바일(~767px): 3D 렌더링 (성능 최적화 적용)
  if (viewportMode === 'mobile') {
    return (
      <div
        className="relative w-full overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-rose-50 via-white to-sky-50 shadow-[0_24px_80px_rgba(15,23,42,0.12)]"
        style={{ height: 'clamp(420px, 72vh, 680px)' }}
      >
        <div ref={mountRef} className="absolute inset-0" role="img" aria-label="3D 여자 얼굴과 손 가이드 모션 그래픽 캔버스" />

        <div className="pointer-events-none absolute left-3 top-3 z-10 flex max-w-[calc(100vw-32px)] items-center gap-2 rounded-2xl border border-line bg-white/85 px-3 py-2 shadow-[0_12px_32px_rgba(15,23,42,0.10)] backdrop-blur sm:left-4 sm:top-4">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
              boxShadow: '0 0 0 4px rgba(244, 114, 182, 0.22)'
            }}
          />
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold leading-tight text-ink">3D 인터랙션 웹</p>
          </div>
        </div>

        <div className="absolute right-3 top-3 z-10 rounded-full border border-line bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-muted shadow-[0_8px_24px_rgba(15,23,42,0.08)] backdrop-blur sm:right-4 sm:top-4">
          단계: <span className="ml-1 font-bold text-ink">{stepLabel}</span>
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-2 left-1/2 z-20 w-[calc(100%-16px)] max-w-[900px] -translate-x-1/2 sm:bottom-3">
          <div className="mb-2 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-line bg-white/85 px-2 py-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.10)] backdrop-blur sm:gap-2 sm:px-3 sm:py-2">
            <button
              type="button"
              onClick={() => controlsRef.current?.setPlaying(!playing)}
              className="rounded-xl px-3 py-1.5 text-[11px] font-bold text-white transition hover:brightness-105 sm:px-3.5 sm:text-xs"
              style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
            >
              {playing ? '일시정지' : '재생'}
            </button>

            <button
              type="button"
              onClick={() => controlsRef.current?.setAutoSeq(!autoSeq)}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
                autoSeq ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              자동 순환
            </button>

            <div className="hidden h-5 w-px bg-line sm:block" />

            <div className="flex items-center gap-1 rounded-xl bg-slate-500/10 p-1">
              {CAMERAS.map((cam) => (
                <button
                  key={cam.key}
                  type="button"
                  onClick={() => controlsRef.current?.applyCameraPreset(cam.key)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
                    cam.key === camPreset ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  {cam.label}
                </button>
              ))}
            </div>

            <div className="hidden h-5 w-px bg-line sm:block" />

            <div className="flex items-center gap-2 px-1">
              <label htmlFor="mannequin-speed" className="text-[11px] font-semibold text-muted">
                속도
              </label>
              <input
                id="mannequin-speed"
                type="range"
                min={0.25}
                max={2}
                step={0.05}
                value={speed}
                onChange={(e) => controlsRef.current?.setSpeed(parseFloat(e.target.value))}
                className="h-1.5 w-20 accent-rose-500"
              />
              <span className="w-9 text-[11px] font-semibold text-muted">{speed.toFixed(1)}x</span>
            </div>

            <div className="flex items-center gap-1">
              {(Object.keys(THEME_META) as ThemeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-label={THEME_META[key].label}
                  title={THEME_META[key].label}
                  onClick={() => controlsRef.current?.applyTheme(key)}
                  className={`h-5 w-5 rounded-full border-2 p-0 transition ${
                    key === themeKey ? 'scale-110 border-ink' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${THEME_META[key].primary}, ${THEME_META[key].secondary})` }}
                />
              ))}
            </div>
          </div>

          <p className="mt-1 hidden text-center text-[11px] text-muted sm:block">
            드래그하여 회전 · 스크롤/핀치하여 확대/축소
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative w-full overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-rose-50 via-white to-sky-50 shadow-[0_24px_80px_rgba(15,23,42,0.12)]"
      style={{ height: 'clamp(420px, 72vh, 680px)' }}
    >
      <div ref={mountRef} className="absolute inset-0" role="img" aria-label="3D 여자 얼굴과 손 가이드 모션 그래픽 캔버스" />

      <div className="pointer-events-none absolute left-3 top-3 z-10 flex max-w-[calc(100vw-32px)] items-center gap-2 rounded-2xl border border-line bg-white/85 px-3 py-2 shadow-[0_12px_32px_rgba(15,23,42,0.10)] backdrop-blur sm:left-4 sm:top-4">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
            boxShadow: '0 0 0 4px rgba(244, 114, 182, 0.22)'
          }}
        />
        <div className="min-w-0">
          <p className="truncate text-lg font-extrabold leading-tight text-ink">3D 인터랙션 웹</p>
        </div>
      </div>

      <div className="absolute right-3 top-3 z-10 rounded-full border border-line bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-muted shadow-[0_8px_24px_rgba(15,23,42,0.08)] backdrop-blur sm:right-4 sm:top-4">
        단계: <span className="ml-1 font-bold text-ink">{stepLabel}</span>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-2 left-1/2 z-20 w-[calc(100%-16px)] max-w-[900px] -translate-x-1/2 sm:bottom-3">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-line bg-white/85 px-2 py-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.10)] backdrop-blur sm:gap-2 sm:px-3 sm:py-2">
          <button
            type="button"
            onClick={() => controlsRef.current?.setPlaying(!playing)}
            className="rounded-xl px-3 py-1.5 text-[11px] font-bold text-white transition hover:brightness-105 sm:px-3.5 sm:text-xs"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
          >
            {playing ? '일시정지' : '재생'}
          </button>

          <button
            type="button"
            onClick={() => controlsRef.current?.setAutoSeq(!autoSeq)}
            className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
              autoSeq ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            자동 순환
          </button>

          <div className="hidden h-5 w-px bg-line sm:block" />

          <div className="flex items-center gap-1 rounded-xl bg-slate-500/10 p-1">
            {CAMERAS.map((cam) => (
              <button
                key={cam.key}
                type="button"
                onClick={() => controlsRef.current?.applyCameraPreset(cam.key)}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
                  cam.key === camPreset ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
                }`}
              >
                {cam.label}
              </button>
            ))}
          </div>

          <div className="hidden h-5 w-px bg-line sm:block" />

          <div className="flex items-center gap-2 px-1">
            <label htmlFor="mannequin-speed" className="text-[11px] font-semibold text-muted">
              속도
            </label>
            <input
              id="mannequin-speed"
              type="range"
              min={0.25}
              max={2}
              step={0.05}
              value={speed}
              onChange={(e) => controlsRef.current?.setSpeed(parseFloat(e.target.value))}
              className="h-1.5 w-20 accent-rose-500"
            />
            <span className="w-9 text-[11px] font-semibold text-muted">{speed.toFixed(1)}x</span>
          </div>

          <div className="flex items-center gap-1">
            {(Object.keys(THEME_META) as ThemeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-label={THEME_META[key].label}
                title={THEME_META[key].label}
                onClick={() => controlsRef.current?.applyTheme(key)}
                className={`h-5 w-5 rounded-full border-2 p-0 transition ${
                  key === themeKey ? 'scale-110 border-ink' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
                style={{ background: `linear-gradient(135deg, ${THEME_META[key].primary}, ${THEME_META[key].secondary})` }}
              />
            ))}
          </div>
        </div>

        <p className="mt-1 hidden text-center text-[11px] text-muted sm:block">
          드래그하여 회전 · 스크롤/핀치하여 확대/축소
        </p>
      </div>
    </div>
  )
}
