import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

import { createPolaroidCanvas } from '../data/placeholderArt';
import type { ModuleConfig, ModuleId } from '../data/portfolio';
import type { UniverseGestureState } from '../interaction/gestureMath';
import type { EasterEggPhase, EasterEggState } from './easterEgg';
import type { GenesisState } from './genesis';
import {
  createCentralPulsarStar,
  createProceduralPlanet,
  type CentralStarRig,
  type ProceduralPlanetRig,
} from './planetBuilder';

export interface PolaroidCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  coverUrl: string;
  summary: string;
  moduleId?: ModuleId;
  workId?: string;
  isUploaded?: boolean;
}

export interface ProjectedPlanet {
  module: ModuleConfig;
  x: number;
  y: number;
  visible: boolean;
  scale: number;
}

export interface UniverseSceneCallbacks {
  onSelectModule: (moduleId: ModuleId) => void;
  onClickCoreStar: () => void;
  onPreviewCard: (card: PolaroidCardItem) => void;
  onFirstInteraction: () => void;
}

interface PolaroidEntry {
  item: PolaroidCardItem;
  group: THREE.Group;
  photoMesh: THREE.Mesh;
  frameMesh: THREE.Mesh;
  photoMat: THREE.MeshBasicMaterial;
  frameMat: THREE.MeshStandardMaterial;
  texture: THREE.CanvasTexture;
  basePos: THREE.Vector3;
  baseRotZ: number;
  bobPhase: number;
}

interface CrystalSeed {
  galaxyPos: THREE.Vector3;
  starfieldPos: THREE.Vector3;
  spinSpeed: THREE.Vector3;
  baseScale: number;
  phase: number;
}

const AURORA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Silky vertical-curtain northern lights inspired by the viral aurora particle tree
const AURORA_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uAurora;
  uniform float uFlash;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = p * 2.04 + vec2(3.7, 1.9);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec3 deepBottom = vec3(0.008, 0.014, 0.036);
    vec3 deepTop = vec3(0.016, 0.028, 0.068);
    vec3 color = mix(deepBottom, deepTop, smoothstep(0.0, 1.0, uv.y));

    // Curtain 1: Emerald-teal vertical silk streaks
    float curve1 = 0.60 + 0.10 * sin(uv.x * 5.0 + uTime * 0.24) + 0.04 * cos(uv.x * 11.0 - uTime * 0.18);
    float verticalRays1 = fbm(vec2(uv.x * 16.0 + uTime * 0.09, uv.y * 1.4 - uTime * 0.05));
    float heightMask1 = exp(-pow((uv.y - curve1) * 5.4, 2.0)) * smoothstep(0.28, 0.72, uv.y);
    float aurora1 = smoothstep(0.30, 0.84, verticalRays1) * heightMask1;

    // Curtain 2: Sapphire-violet upper veil
    float curve2 = 0.70 + 0.08 * cos(uv.x * 4.1 - uTime * 0.17);
    float verticalRays2 = fbm(vec2(uv.x * 12.0 - uTime * 0.07, uv.y * 1.8 + uTime * 0.04));
    float heightMask2 = exp(-pow((uv.y - curve2) * 5.8, 2.0)) * smoothstep(0.38, 0.85, uv.y);
    float aurora2 = smoothstep(0.34, 0.86, verticalRays2) * heightMask2;

    // Subtle cosmic nebula glow behind central galaxy
    float nebulaDist = length((uv - vec2(0.5, 0.48)) * vec2(1.25, 1.7));
    float nebulaGlow = exp(-nebulaDist * nebulaDist * 3.8) * 0.08;

    vec3 emerald = vec3(0.08, 0.82, 0.65);
    vec3 cyan = vec3(0.16, 0.58, 0.94);
    vec3 violet = vec3(0.42, 0.24, 0.86);

    vec3 aColor = mix(emerald, cyan, smoothstep(0.15, 0.85, uv.x)) * aurora1 * 0.34
      + mix(cyan, violet, smoothstep(0.2, 0.9, uv.x)) * aurora2 * 0.24
      + vec3(0.14, 0.22, 0.48) * nebulaGlow;

    color += aColor * uAurora;
    color += vec3(0.42, 0.72, 1.0) * uFlash * 0.22 * exp(-length(uv - 0.5) * 2.3);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const PARTICLE_VERTEX = /* glsl */ `
  attribute vec3 aStarfieldPos;
  attribute vec3 aMiniCenter;
  attribute vec3 aMiniLocal;
  attribute vec3 aBurstDir;
  attribute vec3 aColor;
  attribute vec4 aMeta; // x=role(0..3), y=size, z=twinklePhase, w=riseDelay

  uniform float uTime;
  uniform float uDisperse;
  uniform float uDust;
  uniform float uArms;
  uniform float uOrbits;
  uniform float uAccents;
  uniform float uEggPhase; // 0=idle, 1=burst, 2=mini, 3=vortex, 4=reassemble
  uniform float uEggProgress;
  uniform float uFlash;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float smoother(float t) {
    float x = clamp(t, 0.0, 1.0);
    return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
  }

  vec3 evalBurstPos(vec3 basePos, vec3 burstDir, float phase, float p) {
    float e = smoother(p);
    vec3 pos = basePos + burstDir * (5.8 + 3.2 * sin(phase * 6.2831)) * e;
    pos.xz = rot2(e * 2.15) * pos.xz;
    pos.y += sin(e * 3.14159265) * sin(phase * 6.2831) * 1.35;
    return pos;
  }

  vec3 evalLiveMiniGalaxy(vec3 center, vec3 localOffset, float phase) {
    // Each miniature galaxy spins independently around its own luminous core
    float localR = length(localOffset.xz);
    float localSpin = uTime * (1.85 / (0.35 + localR * 1.1));
    vec3 spun = localOffset;
    spun.xz = rot2(localSpin) * spun.xz;

    // Gentle per-galaxy inclination
    float tiltA = sin(center.x * 1.7 + center.z * 0.9) * 0.58;
    float tiltB = cos(center.y * 1.3 - center.x * 0.8) * 0.42;
    spun.yz = rot2(tiltA) * spun.yz;
    spun.xy = rot2(tiltB) * spun.xy;

    // Grand sweeping drift of the 22 miniature galaxies across the aurora sky
    vec3 driftedCenter = center;
    driftedCenter.xz = rot2(uTime * 0.24) * driftedCenter.xz;
    driftedCenter.y += sin(uTime * 0.95 + center.x * 0.65) * 0.35;
    return driftedCenter + spun;
  }

  vec3 evalVortexPos(vec3 miniPos, float pull) {
    float e = smoother(pull);
    vec3 v = miniPos * mix(1.0, 0.14, e);
    v.xz = rot2(e * 5.6) * v.xz;
    v.y *= mix(1.0, 0.2, e);
    return v;
  }

  void main() {
    float role = aMeta.x;
    float baseSize = aMeta.y;
    float phase = aMeta.z;
    float delay = aMeta.w;

    float roleWeight = uArms;
    if (role > 0.5 && role < 1.5) roleWeight = uOrbits;
    else if (role >= 1.5) roleWeight = uAccents;

    float localReveal = smoothstep(delay * 0.42, delay * 0.42 + 0.55, max(uDust * 0.58, roleWeight));

    // Differential spiral galaxy rotation
    vec3 galaxyPos = position;
    float r = length(galaxyPos.xz);
    float spin = uTime * (0.11 / (1.0 + r * 0.14));
    galaxyPos.xz = rot2(spin) * galaxyPos.xz;

    // Rising luminous stardust wave during genesis
    vec3 riseOrigin = vec3(galaxyPos.x * 1.32, -8.2 + sin(phase * 6.2831) * 2.2, galaxyPos.z * 1.32);
    vec3 formedGalaxy = mix(riseOrigin, galaxyPos, smoothstep(0.0, 1.0, roleWeight));

    // Expanded 3D starfield nebula with gentle breathing drift
    vec3 starPos = aStarfieldPos;
    starPos.x += sin(uTime * 0.28 + phase * 6.2831) * 0.42;
    starPos.y += cos(uTime * 0.24 + phase * 8.1) * 0.42;

    float morphCurve = smoothstep(0.0, 1.0, uDisperse);
    vec3 basePos = mix(formedGalaxy, starPos, morphCurve);
    float transitionSwirl = sin(morphCurve * 3.14159265) * 1.35;
    basePos.xz = rot2(transitionSwirl * (0.35 + 0.65 * fract(phase))) * basePos.xz;

    vec3 finalPos = basePos;
    vec3 outColor = aColor;

    if (uEggPhase > 0.5) {
      float p = uEggProgress;
      vec3 burstEnd = evalBurstPos(basePos, aBurstDir, phase, 1.0);
      vec3 liveMini = evalLiveMiniGalaxy(aMiniCenter, aMiniLocal, phase);

      // Warm golden core + crisp silver-cyan spiral arms for each miniature galaxy
      float miniCore = exp(-length(aMiniLocal.xz) * 2.4);
      vec3 miniColor = mix(
        mix(vec3(0.76, 0.90, 1.0), aColor, 0.35),
        vec3(1.0, 0.90, 0.64),
        miniCore * 0.85
      );

      if (uEggPhase < 1.5) {
        // Phase 1: Seamless burst from exact basePos -> burstEnd
        finalPos = evalBurstPos(basePos, aBurstDir, phase, p);
        outColor = mix(aColor, vec3(0.80, 0.94, 1.0), smoother(p) * 0.72);
      } else if (uEggPhase < 2.5) {
        // Phase 2: Seamless settle from exact burstEnd -> 22 spinning miniature spiral galaxies
        float settle = smoother(p / 0.36);
        finalPos = mix(burstEnd, liveMini, settle);
        vec3 burstCol = mix(aColor, vec3(0.80, 0.94, 1.0), 0.72);
        outColor = mix(burstCol, miniColor, settle);
      } else if (uEggPhase < 3.5) {
        // Phase 3: Seamless pull from exact liveMini -> swirling central vortex
        finalPos = evalVortexPos(liveMini, p);
        outColor = mix(miniColor, vec3(0.95, 0.93, 0.80), smoother(p) * 0.62);
      } else {
        // Phase 4: C1-continuous silky unwind from exact vortexEnd -> exact basePos (zero hard cut!)
        vec3 vortexEnd = evalVortexPos(liveMini, 1.0);
        float unwind = smoother(p);
        finalPos = mix(vortexEnd, basePos, unwind);
        // Gentle decaying spiral flare that is strictly 0 at both p=0 and p=1
        float residualSwirl = sin(p * 3.14159265) * (1.0 - p) * 1.55;
        finalPos.xz = rot2(residualSwirl) * finalPos.xz;
        vec3 vortexCol = mix(miniColor, vec3(0.95, 0.93, 0.80), 0.62);
        outColor = mix(vortexCol, aColor, unwind);
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.52 + 0.48 * sin(uTime * (2.2 + role * 0.7) + phase * 6.2831);
    float glitter = pow(max(0.0, sin(uTime * 3.8 + phase * 19.3)), 12.0);
    float sizeBoost = 1.0 + glitter * 0.65 + uFlash * 0.45;

    gl_PointSize = clamp((baseSize * sizeBoost * uPixelRatio * 38.0) / max(1.0, -mvPosition.z), 1.1, 20.0);

    // Attenuate dense core overlap gently so the galaxy center never washes out (relax during mini-galaxies so mini cores glow crisply)
    float radialAtten = mix(0.48, 1.0, smoothstep(0.4, 4.2, r));
    if (uEggPhase > 1.5 && uEggPhase < 3.5) {
      radialAtten = mix(radialAtten, 0.92, 0.85);
    } else if (uEggPhase >= 3.5) {
      radialAtten = mix(0.92, radialAtten, smoother(uEggProgress));
    }

    vColor = outColor * (0.76 + glitter * 0.52) * radialAtten + vec3(0.22, 0.28, 0.38) * uFlash;
    vAlpha = localReveal * twinkle * mix(0.56, 0.48, morphCurve);
    vSparkle = glitter;
  }
`;

// Crisp diamond star core + soft bloom-ready halo
const PARTICLE_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float d = length(p);
    if (d > 0.5) discard;

    float core = exp(-d * d * 36.0);
    float halo = smoothstep(0.5, 0.0, d) * 0.32;
    float crossFlare = exp(-abs(p.x) * 30.0) * exp(-abs(p.y) * 7.0)
      + exp(-abs(p.y) * 30.0) * exp(-abs(p.x) * 7.0);
    float starShape = core + halo + crossFlare * (0.18 + vSparkle * 0.42);

    gl_FragColor = vec4(vColor * (0.92 + core * 0.42), starShape * vAlpha);
  }
`;

function phaseToUniform(phase: EasterEggPhase): number {
  switch (phase) {
    case 'burst':
      return 1;
    case 'mini-galaxies':
      return 2;
    case 'vortex':
      return 3;
    case 'reassemble':
      return 4;
    default:
      return 0;
  }
}

export class ParticleUniverseScene {
  static isWebGLAvailable(): boolean {
    if (typeof document === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
      );
    } catch {
      return false;
    }
  }

  private readonly container: HTMLElement;
  private readonly callbacks: UniverseSceneCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly pmremGenerator: THREE.PMREMGenerator;
  private readonly envRT: THREE.WebGLRenderTarget;

  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly cosmosRoot = new THREE.Group();
  private readonly polaroidGroup = new THREE.Group();

  private readonly auroraMaterial: THREE.ShaderMaterial;
  private readonly particleMaterial: THREE.ShaderMaterial;
  private readonly bgStarsMaterial: THREE.PointsMaterial;
  private readonly centralStar: CentralStarRig;

  // Metallic 3D glittering star-crystals inspired by electronicminer/gesture-Christmas_tree
  private readonly crystalMesh: THREE.InstancedMesh;
  private readonly crystalSeeds: CrystalSeed[] = [];
  private readonly dummy = new THREE.Object3D();

  private readonly planets: ProceduralPlanetRig[] = [];
  private readonly polaroids: PolaroidEntry[] = [];
  private readonly objectUrls: string[] = [];

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly tempVec = new THREE.Vector3();
  private readonly tempPos = new THREE.Vector3();

  private elapsed = 0;
  private targetYaw = 0;
  private targetPitch = 0.27;
  private currentYaw = 0;
  private currentPitch = 0.27;
  private targetDistance = 16.4;
  private currentDistance = 16.4;

  private isDragging = false;
  private pointerDownPos = { x: 0, y: 0 };
  private lastPointerPos = { x: 0, y: 0 };
  private hasInteracted = false;
  private hoveredCardId: string | null = null;
  private lastDisperse = 0;

  private readonly onPointerDownBound: (e: PointerEvent) => void;
  private readonly onPointerMoveBound: (e: PointerEvent) => void;
  private readonly onPointerUpBound: (e: PointerEvent) => void;
  private readonly onWheelBound: (e: WheelEvent) => void;
  private readonly onResizeBound: () => void;

  constructor(
    container: HTMLElement,
    modules: ModuleConfig[],
    initialCards: PolaroidCardItem[],
    callbacks: UniverseSceneCallbacks
  ) {
    this.container = container;
    this.callbacks = callbacks;

    const width = container.clientWidth || window.innerWidth;
    const height = Math.max(1, container.clientHeight || window.innerHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.84;
    this.renderer.domElement.className = 'universe-canvas';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#02040a');
    this.scene.fog = new THREE.FogExp2('#02040a', 0.0085);

    // RoomEnvironment PBR reflection map (for champagne-gold frames & crystal dust)
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;

    this.camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);
    this.camera.position.set(0, 4.8, this.currentDistance);

    // Post-Processing: RenderPass -> UnrealBloomPass -> OutputPass
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.24, 0.36, 0.86);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Cinematic Cosmic Lighting (warm central star + cool sapphire rim fill)
    this.scene.add(new THREE.AmbientLight('#8fb8ff', 0.36));
    const coreLight = new THREE.PointLight('#ffe8b8', 2.2, 40);
    this.scene.add(coreLight);
    const rimGold = new THREE.DirectionalLight('#ffd68a', 0.82);
    rimGold.position.set(18, 22, 16);
    this.scene.add(rimGold);
    const rimBlue = new THREE.DirectionalLight('#5aa8ff', 0.62);
    rimBlue.position.set(-20, 12, -18);
    this.scene.add(rimBlue);

    // 1. Seamless Spherical Aurora Sky Dome (zero plane cutoff at any camera angle or aspect ratio)
    this.auroraMaterial = new THREE.ShaderMaterial({
      vertexShader: AURORA_VERTEX,
      fragmentShader: AURORA_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uAurora: { value: 0 },
        uFlash: { value: 0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
    });
    const auroraDome = new THREE.Mesh(new THREE.SphereGeometry(96, 36, 24), this.auroraMaterial);
    this.scene.add(auroraDome);

    // 2. Deep-Space Background Starfield
    const bgStars = this.createBackgroundStars();
    this.bgStarsMaterial = bgStars.material as THREE.PointsMaterial;
    this.scene.add(bgStars);

    // 3. Tilted Particle Galaxy (24,000 sparkling stars) + 1,200 Metallic 3D Star Crystals
    this.cosmosRoot.rotation.x = 0.24;
    this.cosmosRoot.rotation.z = -0.085;
    this.scene.add(this.cosmosRoot);

    const { points, material } = this.createMainParticleSystem(24000);
    this.particleMaterial = material;
    this.cosmosRoot.add(points);

    this.crystalMesh = this.createMetallicCrystalDust(1200);
    this.cosmosRoot.add(this.crystalMesh);

    // 4. Central Procedural Plasma Star
    this.centralStar = createCentralPulsarStar();
    this.cosmosRoot.add(this.centralStar.group);

    // 5. Four Procedural GLSL Module Planets (with Fresnel atmospheres, clouds, rings & moons)
    for (const mod of modules) {
      const rig = createProceduralPlanet(mod);
      this.cosmosRoot.add(rig.orbitLine);
      this.cosmosRoot.add(rig.group);
      this.planets.push(rig);
    }

    // 6. Floating 3D Champagne-Gold Framed Polaroid Work Cards
    this.scene.add(this.polaroidGroup);
    for (const card of initialCards) {
      this.appendPolaroidCard(card);
    }
    this.layoutPolaroids();

    // Events
    this.onPointerDownBound = this.handlePointerDown.bind(this);
    this.onPointerMoveBound = this.handlePointerMove.bind(this);
    this.onPointerUpBound = this.handlePointerUp.bind(this);
    this.onWheelBound = this.handleWheel.bind(this);
    this.onResizeBound = this.resize.bind(this);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    dom.addEventListener('wheel', this.onWheelBound, { passive: false });
    window.addEventListener('resize', this.onResizeBound);
  }

  private createBackgroundStars(): THREE.Points {
    const count = 2200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#e0eeff'),
      new THREE.Color('#fef3c7'),
      new THREE.Color('#bae6fd'),
      new THREE.Color('#e9d5ff'),
    ];

    for (let i = 0; i < count; i++) {
      const r = 30 + Math.random() * 52;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return new THREE.Points(geom, mat);
  }

  private createMetallicCrystalDust(count: number): THREE.InstancedMesh {
    const geo = new THREE.OctahedronGeometry(0.065, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.92,
      roughness: 0.14,
      emissive: '#3d2f10',
      emissiveIntensity: 0.45,
    });

    const instanced = new THREE.InstancedMesh(geo, mat, count);
    const gold = new THREE.Color('#ffd966');
    const silver = new THREE.Color('#d8ecff');
    const cyan = new THREE.Color('#7dd3fc');
    const rose = new THREE.Color('#fda4af');
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const arm = i % 4;
      const r = 1.1 + Math.pow(Math.random(), 0.85) * 9.8;
      const angle = (arm / 4) * Math.PI * 2 + r * 0.62 + (Math.random() - 0.5) * 0.45;
      const gy = (Math.random() - 0.5) * (0.9 * Math.exp(-r * 0.18) + 0.18);
      const galaxyPos = new THREE.Vector3(Math.cos(angle) * r, gy, Math.sin(angle) * r);

      const sr = 6.5 + Math.random() * 14.5;
      const st = Math.random() * Math.PI * 2;
      const sp = Math.acos(2 * Math.random() - 1);
      const starfieldPos = new THREE.Vector3(
        sr * Math.sin(sp) * Math.cos(st),
        sr * Math.cos(sp) * 0.72,
        sr * Math.sin(sp) * Math.sin(st)
      );

      this.crystalSeeds.push({
        galaxyPos,
        starfieldPos,
        spinSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 2.2
        ),
        baseScale: 0.55 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      });

      const pick = Math.random();
      if (pick < 0.52) c.copy(gold);
      else if (pick < 0.78) c.copy(silver);
      else if (pick < 0.91) c.copy(cyan);
      else c.copy(rose);
      instanced.setColorAt(i, c);

      this.dummy.position.copy(galaxyPos);
      this.dummy.scale.setScalar(0.001);
      this.dummy.updateMatrix();
      instanced.setMatrixAt(i, this.dummy.matrix);
    }

    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    return instanced;
  }

  private createMainParticleSystem(count: number): {
    points: THREE.Points;
    material: THREE.ShaderMaterial;
  } {
    const galaxyPos = new Float32Array(count * 3);
    const starfieldPos = new Float32Array(count * 3);
    const miniCenterArr = new Float32Array(count * 3);
    const miniLocalArr = new Float32Array(count * 3);
    const burstDir = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const meta = new Float32Array(count * 4);

    // 22 miniature swirling spiral galaxies arranged along a grand 3D golden-spiral stream
    const miniCount = 22;
    const miniCenters: THREE.Vector3[] = [];
    for (let m = 0; m < miniCount; m++) {
      const t = (m + 0.5) / miniCount;
      const goldenAngle = m * 2.3999632;
      const radius = 2.8 + Math.sqrt(t) * 8.2;
      const y = (t - 0.5) * 6.6 + Math.sin(goldenAngle * 1.4) * 1.15;
      miniCenters.push(new THREE.Vector3(Math.cos(goldenAngle) * radius, y, Math.sin(goldenAngle) * radius));
    }

    const silverA = new THREE.Color('#f8fbff');
    const silverB = new THREE.Color('#b8d6ff');
    const goldA = new THREE.Color('#fff0b3');
    const goldB = new THREE.Color('#f59e0b');
    const cyanColor = new THREE.Color('#38bdf8');
    const rubyColor = new THREE.Color('#fb7185');
    const tmpColor = new THREE.Color();

    const armCount = 4;

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      let role = 0;
      if (u < 0.55) role = 0;
      else if (u < 0.80) role = 1;
      else if (u < 0.91) role = 2;
      else role = 3;

      const armIdx = i % armCount;
      const radius = Math.pow(Math.random(), 0.82) * 11.2 + 0.32;
      const spinAngle = radius * 0.64;
      const branchAngle = (armIdx / armCount) * Math.PI * 2;
      const spread = 0.28 + radius * 0.13;
      const scatterX = (Math.random() - 0.5) * spread * 1.6;
      const scatterZ = (Math.random() - 0.5) * spread * 1.6;
      const ySpread = (Math.random() - 0.5) * (1.45 * Math.exp(-radius * 0.24) + 0.16);

      let gx = Math.cos(branchAngle + spinAngle) * radius + scatterX;
      let gz = Math.sin(branchAngle + spinAngle) * radius + scatterZ;
      let gy = ySpread;

      if (role === 1) {
        const ringR = 1.2 + (i % 5) * 2.0 + (Math.random() - 0.5) * 0.55;
        const ringA = Math.random() * Math.PI * 2;
        gx = Math.cos(ringA) * ringR;
        gz = Math.sin(ringA) * ringR;
        gy = (Math.random() - 0.5) * 0.36;
      }

      galaxyPos[i * 3] = gx;
      galaxyPos[i * 3 + 1] = gy;
      galaxyPos[i * 3 + 2] = gz;

      // Wide spherical starfield nebula
      const sr = 6.2 + Math.random() * 16.0;
      const sTheta = Math.random() * Math.PI * 2;
      const sPhi = Math.acos(2 * Math.random() - 1);
      starfieldPos[i * 3] = sr * Math.sin(sPhi) * Math.cos(sTheta);
      starfieldPos[i * 3 + 1] = sr * Math.cos(sPhi) * 0.68;
      starfieldPos[i * 3 + 2] = sr * Math.sin(sPhi) * Math.sin(sTheta);

      // Miniature galaxy center + local 2-arm logarithmic spiral offset (spun independently in vertex shader)
      const miniIdx = i % miniCount;
      const miniCenter = miniCenters[miniIdx];
      const miniScale = 0.85 + (miniIdx % 4) * 0.22;
      const miniR = Math.pow(Math.random(), 0.78) * 1.38 * miniScale;
      const miniArm = (i % 2) * Math.PI;
      const miniAngle = miniArm + miniR * 3.45 + (Math.random() - 0.5) * (0.28 + miniR * 0.24);
      const mx = Math.cos(miniAngle) * miniR;
      const mz = Math.sin(miniAngle) * miniR;
      const my = (Math.random() - 0.5) * (0.16 * Math.exp(-miniR * 1.4) + 0.03);

      miniCenterArr[i * 3] = miniCenter.x;
      miniCenterArr[i * 3 + 1] = miniCenter.y;
      miniCenterArr[i * 3 + 2] = miniCenter.z;
      miniLocalArr[i * 3] = mx;
      miniLocalArr[i * 3 + 1] = my;
      miniLocalArr[i * 3 + 2] = mz;

      const dir = new THREE.Vector3(gx, gy + (Math.random() - 0.5) * 2.6, gz).normalize();
      burstDir[i * 3] = dir.x;
      burstDir[i * 3 + 1] = dir.y;
      burstDir[i * 3 + 2] = dir.z;

      let size = 0.72 + Math.random() * 1.15;
      if (role === 0) {
        tmpColor.copy(silverA).lerp(silverB, Math.random());
      } else if (role === 1) {
        tmpColor.copy(goldA).lerp(goldB, Math.random() * 0.62);
        size = 0.9 + Math.random() * 1.25;
      } else if (role === 2) {
        tmpColor.copy(cyanColor);
        size = 1.25 + Math.random() * 1.45;
      } else {
        tmpColor.copy(rubyColor);
        size = 1.2 + Math.random() * 1.35;
      }

      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;

      meta[i * 4] = role;
      meta[i * 4 + 1] = size;
      meta[i * 4 + 2] = Math.random();
      meta[i * 4 + 3] = Math.min(1, radius / 11.4);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(galaxyPos, 3));
    geom.setAttribute('aStarfieldPos', new THREE.BufferAttribute(starfieldPos, 3));
    geom.setAttribute('aMiniCenter', new THREE.BufferAttribute(miniCenterArr, 3));
    geom.setAttribute('aMiniLocal', new THREE.BufferAttribute(miniLocalArr, 3));
    geom.setAttribute('aBurstDir', new THREE.BufferAttribute(burstDir, 3));
    geom.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geom.setAttribute('aMeta', new THREE.BufferAttribute(meta, 4));

    const material = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uDisperse: { value: 0 },
        uDust: { value: 0 },
        uArms: { value: 0 },
        uOrbits: { value: 0 },
        uAccents: { value: 0 },
        uEggPhase: { value: 0 },
        uEggProgress: { value: 0 },
        uFlash: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { points: new THREE.Points(geom, material), material };
  }

  private appendPolaroidCard(item: PolaroidCardItem): PolaroidEntry {
    const initialCanvas = createPolaroidCanvas({
      title: item.title,
      subtitle: item.subtitle,
      badge: item.badge,
      accentColor: item.accentColor,
      image: null,
    });
    const texture = new THREE.CanvasTexture(initialCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;

    // 3D beveled champagne-gold metallic frame (inspired by electronicminer_tree.html)
    const frameMat = new THREE.MeshStandardMaterial({
      color: '#e8c468',
      metalness: 0.92,
      roughness: 0.16,
      emissive: '#3b2b0a',
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0,
    });
    const frameMesh = new THREE.Mesh(new THREE.BoxGeometry(2.14, 2.58, 0.07), frameMat);
    frameMesh.userData = { cardId: item.id };

    const photoMat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.02, 2.45), photoMat);
    photoMesh.position.z = 0.042;
    photoMesh.userData = { cardId: item.id };

    const group = new THREE.Group();
    group.add(frameMesh, photoMesh);
    this.polaroidGroup.add(group);

    const entry: PolaroidEntry = {
      item,
      group,
      photoMesh,
      frameMesh,
      photoMat,
      frameMat,
      texture,
      basePos: new THREE.Vector3(),
      baseRotZ: (Math.random() - 0.5) * 0.16,
      bobPhase: Math.random() * Math.PI * 2,
    };
    this.polaroids.push(entry);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const updatedCanvas = createPolaroidCanvas({
        title: item.title,
        subtitle: item.subtitle,
        badge: item.badge,
        accentColor: item.accentColor,
        image: img,
      });
      entry.texture.image = updatedCanvas;
      entry.texture.needsUpdate = true;
    };
    img.src = item.coverUrl;

    return entry;
  }

  private layoutPolaroids(): void {
    const total = this.polaroids.length;
    if (total === 0) return;

    for (let i = 0; i < total; i++) {
      const entry = this.polaroids[i];
      const angle = (i / total) * Math.PI * 2 - Math.PI * 0.35;
      const radius = 6.6 + (i % 2) * 1.65;
      const y = ((i % 3) - 1) * 1.85 + Math.sin(i * 1.7) * 0.4;
      entry.basePos.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    }
  }

  async addUploadedPhoto(file: File): Promise<PolaroidCardItem> {
    const objectUrl = URL.createObjectURL(file);
    this.objectUrls.push(objectUrl);

    const cleanName = file.name.replace(/\.[^.]+$/, '') || '自定义照片';
    const item: PolaroidCardItem = {
      id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: cleanName,
      subtitle: '本地临时挂入星河',
      badge: '本地预览',
      accentColor: '#38bdf8',
      coverUrl: objectUrl,
      summary: '该照片仅在当前浏览器会话中悬浮展示，刷新页面后不会上传至任何服务器。',
      isUploaded: true,
    };

    this.appendPolaroidCard(item);
    this.layoutPolaroids();
    return item;
  }

  update(
    dt: number,
    params: {
      genesis: GenesisState;
      easterEgg: EasterEggState;
      gesture: UniverseGestureState;
      paused: boolean;
    }
  ): ProjectedPlanet[] {
    if (params.paused) {
      return [];
    }

    const safeDt = Math.min(0.05, Math.max(0, dt));
    this.elapsed += safeDt;

    const { genesis, easterEgg, gesture } = params;
    this.lastDisperse = gesture.disperse;

    // Smooth camera orbit + gesture offset
    const damp = 1 - Math.exp(-6.5 * safeDt);
    this.currentYaw += (this.targetYaw + gesture.rotY - this.currentYaw) * damp;
    this.currentPitch += (this.targetPitch + gesture.rotX - this.currentPitch) * damp;
    this.currentDistance += (this.targetDistance - this.currentDistance) * damp;

    const clampedPitch = Math.max(-0.52, Math.min(0.95, this.currentPitch));
    const camX = Math.sin(this.currentYaw) * Math.cos(clampedPitch) * this.currentDistance;
    const camY = Math.sin(clampedPitch) * this.currentDistance;
    const camZ = Math.cos(this.currentYaw) * Math.cos(clampedPitch) * this.currentDistance;
    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(0, 0, 0);

    // Aurora & background stars
    this.auroraMaterial.uniforms.uTime.value = this.elapsed;
    this.auroraMaterial.uniforms.uAurora.value = genesis.weights.aurora;
    this.auroraMaterial.uniforms.uFlash.value = easterEgg.flash;
    this.bgStarsMaterial.opacity = genesis.weights.stars * 0.88;

    // Main 24,000-particle system
    const u = this.particleMaterial.uniforms;
    u.uTime.value = this.elapsed;
    u.uDisperse.value = gesture.disperse;
    u.uDust.value = genesis.weights.dust;
    u.uArms.value = genesis.weights.arms;
    u.uOrbits.value = genesis.weights.orbits;
    u.uAccents.value = genesis.weights.accents;
    u.uEggPhase.value = phaseToUniform(easterEgg.phase);
    u.uEggProgress.value = easterEgg.phaseProgress;
    u.uFlash.value = easterEgg.flash;

    // Metallic 3D crystal dust instances (smooth continuous fade via easterEgg.sceneFade — zero pop)
    const eggSceneFade = easterEgg.sceneFade;
    const crystalVis = genesis.weights.orbits * eggSceneFade;
    const morphT = THREE.MathUtils.smoothstep(gesture.disperse, 0, 1);
    const cosSpin = Math.cos(this.elapsed * 0.08);
    const sinSpin = Math.sin(this.elapsed * 0.08);
    for (let i = 0; i < this.crystalSeeds.length; i++) {
      const s = this.crystalSeeds[i];
      const gx = s.galaxyPos.x * cosSpin - s.galaxyPos.z * sinSpin;
      const gz = s.galaxyPos.x * sinSpin + s.galaxyPos.z * cosSpin;
      this.tempPos.set(gx, s.galaxyPos.y, gz).lerp(s.starfieldPos, morphT);
      this.dummy.position.copy(this.tempPos);
      this.dummy.rotation.set(
        this.elapsed * s.spinSpeed.x + s.phase,
        this.elapsed * s.spinSpeed.y + s.phase,
        this.elapsed * s.spinSpeed.z
      );
      const pulse = 0.72 + 0.35 * Math.sin(this.elapsed * 3.1 + s.phase);
      this.dummy.scale.setScalar(Math.max(0.0001, s.baseScale * pulse * crystalVis));
      this.dummy.updateMatrix();
      this.crystalMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.crystalMesh.instanceMatrix.needsUpdate = true;

    // Central Procedural Plasma Star (smoothly dims to 0.25 during mini-galaxies and glides back via sceneFade)
    const coreVis = genesis.weights.core * (0.24 + 0.76 * eggSceneFade);
    const corePulse = 1 + Math.sin(this.elapsed * 2.8) * 0.06 + easterEgg.flash * 0.55;
    this.centralStar.uniforms.uTime.value = this.elapsed;
    this.centralStar.uniforms.uReveal.value = coreVis;
    this.centralStar.uniforms.uFlash.value = easterEgg.flash;
    this.centralStar.group.visible = coreVis > 0.02;
    this.centralStar.starMesh.rotation.y = this.elapsed * 0.18;
    this.centralStar.starMesh.scale.setScalar(Math.max(0.01, coreVis * corePulse));
    this.centralStar.coronaMesh.scale.setScalar(Math.max(0.01, coreVis * corePulse * 1.05));
    (this.centralStar.flareSprite.material as THREE.SpriteMaterial).opacity = coreVis * 0.56;
    this.centralStar.flareSprite.scale.setScalar(3.6 * corePulse * Math.max(0.01, coreVis));

    // Four Procedural GLSL Module Planets with smooth fade-out/fade-in during easter egg
    const width = this.renderer.domElement.clientWidth || window.innerWidth;
    const height = this.renderer.domElement.clientHeight || window.innerHeight;
    const planetVis = genesis.weights.planets * eggSceneFade;
    const projected: ProjectedPlanet[] = [];

    for (let i = 0; i < this.planets.length; i++) {
      const p = this.planets[i];
      p.angle += p.config.orbitSpeed * safeDt;
      const r = p.config.orbitRadius * (1 + gesture.disperse * 0.28);
      const px = Math.cos(p.angle) * r;
      const elevationBias = i % 2 === 0 ? 0.42 : -0.42;
      const py = elevationBias + Math.sin(this.elapsed * 0.85 + p.config.orbitAngle) * 0.22;
      const pz = Math.sin(p.angle) * r;

      p.group.position.set(px, py, pz);
      p.group.scale.setScalar(Math.max(0.001, planetVis * (1 - gesture.disperse * 0.18)));
      p.group.visible = planetVis > 0.02;

      // Axial spin + cloud drift + satellite moon orbit
      p.planetMesh.rotation.y = this.elapsed * (0.16 + p.config.orbitSpeed * 1.1);
      if (p.cloudMesh) {
        p.cloudMesh.rotation.y = this.elapsed * 0.24;
      }
      if (p.moonPivot) {
        p.moonPivot.rotation.y = this.elapsed * 0.55;
      }

      // Compute world-space sunlight direction from planet -> central pulsar star
      p.uniforms.uTime.value = this.elapsed;
      p.group.getWorldPosition(this.tempVec);
      p.uniforms.uLightDir.value.copy(this.tempVec).negate().normalize();

      const orbitOpacity = 0.14 * planetVis * Math.max(0, 1 - gesture.disperse * 2.4);
      (p.orbitLine.material as THREE.LineBasicMaterial).opacity = orbitOpacity;
      p.orbitLine.visible = orbitOpacity > 0.006;

      this.tempVec.project(this.camera);
      const visible =
        planetVis > 0.35 &&
        this.tempVec.z >= -1 &&
        this.tempVec.z <= 1 &&
        Math.abs(this.tempVec.x) <= 1.04 &&
        Math.abs(this.tempVec.y) <= 1.04;

      projected.push({
        module: p.config,
        x: (this.tempVec.x * 0.5 + 0.5) * width,
        y: (-this.tempVec.y * 0.5 + 0.5) * height,
        visible,
        scale: 1 - gesture.disperse * 0.16,
      });
    }

    // Floating 3D Champagne-Gold Framed Polaroids (smoothly fade during easter egg via eggSceneFade)
    const cardReveal =
      THREE.MathUtils.smoothstep(gesture.disperse, 0.26, 0.82) *
      genesis.weights.planets *
      eggSceneFade;
    this.polaroidGroup.rotation.y = this.elapsed * 0.055;

    for (const entry of this.polaroids) {
      const isHovered = this.hoveredCardId === entry.item.id;
      const hoverScale = isHovered ? 1.13 : 1.0;
      const s = Math.max(0.001, cardReveal * hoverScale);
      entry.group.visible = cardReveal > 0.03;
      entry.photoMat.opacity = Math.min(0.98, cardReveal * 1.05);
      entry.frameMat.opacity = Math.min(0.96, cardReveal * 1.05);
      entry.group.scale.setScalar(s);
      entry.group.position.set(
        entry.basePos.x,
        entry.basePos.y + Math.sin(this.elapsed * 1.15 + entry.bobPhase) * 0.24,
        entry.basePos.z
      );
      entry.group.lookAt(this.camera.position);
      entry.group.rotateZ(entry.baseRotZ);
    }

    // Boost bloom selectively during supernova burst/reassemble
    this.bloomPass.strength = 0.24 + easterEgg.flash * 0.42;

    this.composer.render();
    return projected;
  }

  pickCardForCursor(cursorX: number, cursorY: number): PolaroidCardItem | null {
    if (this.polaroids.length === 0 || this.lastDisperse < 0.35) {
      return null;
    }

    const targetNdcX = cursorX * 2 - 1;
    const targetNdcY = -(cursorY * 2 - 1);
    let bestItem: PolaroidCardItem | null = null;
    let bestScore = Number.POSITIVE_INFINITY;

    for (const entry of this.polaroids) {
      if (!entry.group.visible) continue;
      entry.group.getWorldPosition(this.tempVec);
      this.tempVec.project(this.camera);
      if (this.tempVec.z < -1 || this.tempVec.z > 1) continue;

      const distSq =
        (this.tempVec.x - targetNdcX) * (this.tempVec.x - targetNdcX) +
        (this.tempVec.y - targetNdcY) * (this.tempVec.y - targetNdcY);
      const score = distSq + this.tempVec.z * 0.08;
      if (score < bestScore) {
        bestScore = score;
        bestItem = entry.item;
      }
    }

    return bestItem ?? this.polaroids[0]?.item ?? null;
  }

  getCoreStarScreenPos(): { x: number; y: number; visible: boolean } {
    const width = this.renderer.domElement.clientWidth || window.innerWidth;
    const height = this.renderer.domElement.clientHeight || window.innerHeight;
    this.centralStar.group.getWorldPosition(this.tempVec);
    this.tempVec.project(this.camera);
    return {
      x: (this.tempVec.x * 0.5 + 0.5) * width,
      y: (-this.tempVec.y * 0.5 + 0.5) * height,
      visible: this.tempVec.z >= -1 && this.tempVec.z <= 1,
    };
  }

  resize(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const pr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
    this.particleMaterial.uniforms.uPixelRatio.value = pr;
  }

  private updatePointerNdc(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
  }

  private handlePointerDown(e: PointerEvent): void {
    this.isDragging = true;
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
    this.lastPointerPos = { x: e.clientX, y: e.clientY };
    if (!this.hasInteracted) {
      this.hasInteracted = true;
      this.callbacks.onFirstInteraction();
    }
  }

  private handlePointerMove(e: PointerEvent): void {
    if (this.isDragging) {
      const dx = e.clientX - this.lastPointerPos.x;
      const dy = e.clientY - this.lastPointerPos.y;
      this.lastPointerPos = { x: e.clientX, y: e.clientY };
      this.targetYaw -= dx * 0.0055;
      this.targetPitch = Math.max(-0.48, Math.min(0.88, this.targetPitch + dy * 0.0045));
      return;
    }

    this.updatePointerNdc(e);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const visibleCards = this.polaroids
      .filter((p) => p.group.visible)
      .flatMap((p) => [p.photoMesh, p.frameMesh]);
    const cardHits = this.raycaster.intersectObjects(visibleCards, false);
    if (cardHits.length > 0) {
      this.hoveredCardId = String(cardHits[0].object.userData.cardId ?? '');
      this.renderer.domElement.style.cursor = 'pointer';
      return;
    }

    this.hoveredCardId = null;
    const interactiveTargets = [
      this.centralStar.hitSphere,
      ...this.planets.filter((p) => p.group.visible).map((p) => p.hitSphere),
    ];
    const hits = this.raycaster.intersectObjects(interactiveTargets, false);
    this.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
  }

  private handlePointerUp(e: PointerEvent): void {
    if (!this.isDragging) return;
    this.isDragging = false;

    const moved = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    if (moved > 7) return;

    this.updatePointerNdc(e);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    if (this.lastDisperse > 0.3) {
      const visibleCards = this.polaroids
        .filter((p) => p.group.visible)
        .flatMap((p) => [p.photoMesh, p.frameMesh]);
      const cardHits = this.raycaster.intersectObjects(visibleCards, false);
      if (cardHits.length > 0) {
        const id = String(cardHits[0].object.userData.cardId ?? '');
        const found = this.polaroids.find((p) => p.item.id === id);
        if (found) {
          this.callbacks.onPreviewCard(found.item);
          return;
        }
      }
    }

    const planetTargets = this.planets.filter((p) => p.group.visible).map((p) => p.hitSphere);
    const planetHits = this.raycaster.intersectObjects(planetTargets, false);
    if (planetHits.length > 0) {
      const moduleId = planetHits[0].object.userData.moduleId as ModuleId | undefined;
      if (moduleId) {
        this.callbacks.onSelectModule(moduleId);
        return;
      }
    }

    const coreHits = this.raycaster.intersectObject(this.centralStar.hitSphere, false);
    if (coreHits.length > 0) {
      this.callbacks.onClickCoreStar();
    }
  }

  private handleWheel(e: WheelEvent): void {
    e.preventDefault();
    this.targetDistance = Math.max(9.2, Math.min(27, this.targetDistance + e.deltaY * 0.01));
  }

  dispose(): void {
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    dom.removeEventListener('wheel', this.onWheelBound);
    window.removeEventListener('resize', this.onResizeBound);

    for (const url of this.objectUrls) {
      URL.revokeObjectURL(url);
    }
    this.envRT.dispose();
    this.pmremGenerator.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    if (dom.parentNode) {
      dom.parentNode.removeChild(dom);
    }
  }
}
