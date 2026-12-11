import * as THREE from 'three';
import type { ModuleConfig, ModuleId } from '../data/portfolio';

export interface ProceduralPlanetRig {
  config: ModuleConfig;
  group: THREE.Group;
  hitSphere: THREE.Mesh;
  planetMesh: THREE.Mesh;
  cloudMesh: THREE.Mesh | null;
  ringMesh: THREE.Mesh | null;
  moonPivot: THREE.Group | null;
  orbitLine: THREE.LineLoop;
  uniforms: {
    uTime: { value: number };
    uLightDir: { value: THREE.Vector3 };
  };
  angle: number;
}

export interface CentralStarRig {
  group: THREE.Group;
  hitSphere: THREE.Mesh;
  starMesh: THREE.Mesh;
  coronaMesh: THREE.Mesh;
  flareSprite: THREE.Sprite;
  uniforms: {
    uTime: { value: number };
    uReveal: { value: number };
    uFlash: { value: number };
  };
}

// Shared 3D simplex-style value noise for smooth seamless spherical planet surfaces
const NOISE_3D_GLSL = /* glsl */ `
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise3(p);
      p = p * 2.04 + vec3(11.3, 7.1, 5.7);
      a *= 0.5;
    }
    return v;
  }
`;

const PLANET_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  void main() {
    vPosLocal = normalize(position);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const PLANET_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uLightDir;
  uniform int uStyle; // 0=visual ice/sapphire, 1=motion gas giant, 2=code cyber-obsidian, 3=strategy emerald terran
  uniform vec3 uAccent;
  uniform vec3 uSecondary;

  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${NOISE_3D_GLSL}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uLightDir);

    float ndl = dot(N, L);
    float dayFactor = smoothstep(-0.22, 0.65, ndl);
    float twilight = smoothstep(-0.28, 0.08, ndl) * (1.0 - smoothstep(0.08, 0.35, ndl));
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    vec3 p = vPosLocal;
    vec3 surface = vec3(0.1);
    vec3 emissive = vec3(0.0);
    float specStrength = 0.15;

    if (uStyle == 0) {
      // 视觉星: Sapphire ocean + alabaster crystal continents + iridescent ice sheen
      float continent = fbm3(p * 2.9 + vec3(0.0, uTime * 0.02, 0.0));
      float ridge = fbm3(p * 7.2 + continent * 1.4);
      vec3 deepSea = vec3(0.07, 0.14, 0.42);
      vec3 midSea = vec3(0.24, 0.42, 0.88);
      vec3 iceLand = vec3(0.84, 0.90, 1.00);
      vec3 violetVeil = vec3(0.62, 0.50, 0.98);

      float landMask = smoothstep(0.47, 0.58, continent);
      vec3 seaCol = mix(deepSea, midSea, smoothstep(0.22, 0.48, continent));
      vec3 landCol = mix(violetVeil, iceLand, smoothstep(0.32, 0.72, ridge));
      surface = mix(seaCol, landCol, landMask);
      specStrength = mix(0.68, 0.22, landMask);
      emissive = vec3(0.22, 0.36, 0.85) * fresnel * 0.55;
    } else if (uStyle == 1) {
      // 影像星: Jupiter/Saturn style banded amber-rose gas giant with swirling storms
      float warp = fbm3(p * 3.2 + vec3(uTime * 0.04, 0.0, -uTime * 0.03));
      float lat = p.y * 8.5 + (warp - 0.5) * 3.1;
      float bands = 0.5 + 0.5 * sin(lat * 2.4 + fbm3(p * 5.0) * 1.6);
      float storm = smoothstep(0.66, 0.82, fbm3(p * 4.6 + vec3(warp * 2.0)));

      vec3 creamGold = vec3(0.98, 0.86, 0.64);
      vec3 warmAmber = vec3(0.86, 0.48, 0.18);
      vec3 deepCopper = vec3(0.38, 0.14, 0.16);
      vec3 roseStorm = vec3(0.98, 0.46, 0.54);

      surface = mix(deepCopper, warmAmber, smoothstep(0.15, 0.58, bands));
      surface = mix(surface, creamGold, smoothstep(0.58, 0.92, bands));
      surface = mix(surface, roseStorm, storm * 0.72);
      specStrength = 0.2;
      emissive = vec3(0.92, 0.48, 0.22) * fresnel * 0.45;
    } else if (uStyle == 2) {
      // 代码星: Dark obsidian core with glowing cyan & emerald neural/aurora energy veins
      float crust = fbm3(p * 3.4);
      float veinsRaw = abs(fbm3(p * 6.4 + vec3(uTime * 0.03, -uTime * 0.02, 0.0)) - 0.5);
      float veins = smoothstep(0.055, 0.008, veinsRaw);
      float pulse = 0.72 + 0.28 * sin(uTime * 2.3 + crust * 9.0);

      vec3 obsidian = mix(vec3(0.03, 0.06, 0.13), vec3(0.09, 0.16, 0.28), crust);
      vec3 veinCol = mix(vec3(0.18, 0.78, 1.0), vec3(0.20, 0.94, 0.68), smoothstep(0.35, 0.75, crust));
      surface = obsidian;
      emissive = veinCol * veins * 1.45 * pulse + vec3(0.16, 0.62, 0.96) * fresnel * 0.65;
      specStrength = 0.48;
    } else {
      // 策略星: Lush emerald-jade terran world with deep teal oceans & snow caps
      float elev = fbm3(p * 3.1 + vec3(2.4, 0.0, 1.2));
      float detail = fbm3(p * 8.0);
      float polar = smoothstep(0.76, 0.92, abs(p.y) + (detail - 0.5) * 0.12);
      float land = smoothstep(0.49, 0.56, elev);

      vec3 ocean = mix(vec3(0.04, 0.20, 0.28), vec3(0.09, 0.42, 0.48), smoothstep(0.25, 0.5, elev));
      vec3 forest = mix(vec3(0.11, 0.46, 0.30), vec3(0.42, 0.72, 0.34), smoothstep(0.55, 0.8, elev + detail * 0.2));
      vec3 snow = vec3(0.93, 0.97, 0.96);

      surface = mix(ocean, forest, land);
      surface = mix(surface, snow, polar);
      specStrength = mix(0.75, 0.12, land);
      emissive = vec3(0.18, 0.72, 0.52) * fresnel * 0.45;
    }

    // Specular sunlight highlight
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 38.0) * specStrength * dayFactor;

    // Night side subtle ambient + warm atmospheric twilight scatter
    vec3 lit = surface * (0.14 + 0.96 * dayFactor)
      + mix(uAccent, uSecondary, 0.45) * twilight * 0.26
      + vec3(1.0, 0.97, 0.92) * spec
      + emissive;

    gl_FragColor = vec4(lit, 1.0);
  }
`;

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uLightDir;
  uniform float uIntensity;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uLightDir);

    float rim = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 3.4);
    float sunSide = smoothstep(-0.4, 0.8, dot(N, L)) * 0.72 + 0.28;
    float alpha = rim * sunSide * uIntensity;
    gl_FragColor = vec4(uColor * (1.25 + rim * 0.6), alpha);
  }
`;

const CLOUD_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uLightDir;
  uniform vec3 uColor;
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;

  ${NOISE_3D_GLSL}

  void main() {
    vec3 N = normalize(vNormalWorld);
    float day = smoothstep(-0.25, 0.65, dot(N, normalize(uLightDir)));
    float n = fbm3(vPosLocal * 4.2 + vec3(uTime * 0.06, 0.0, -uTime * 0.04));
    float alpha = smoothstep(0.52, 0.78, n) * (0.22 + 0.68 * day);
    gl_FragColor = vec4(uColor * (0.4 + 0.75 * day), alpha * 0.72);
  }
`;

const RING_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocalPos;
  void main() {
    vUv = uv;
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAGMENT = /* glsl */ `
  uniform vec3 uInnerColor;
  uniform vec3 uOuterColor;
  uniform float uInnerR;
  uniform float uOuterR;
  uniform float uTime;
  varying vec3 vLocalPos;

  void main() {
    float r = length(vLocalPos.xy);
    float t = clamp((r - uInnerR) / max(0.001, uOuterR - uInnerR), 0.0, 1.0);
    float angle = atan(vLocalPos.y, vLocalPos.x);

    // Multi-frequency Saturn-style bands + Cassini division gap
    float bands = 0.55 + 0.45 * sin(t * 46.0 + sin(t * 14.0) * 1.4);
    float fineDust = 0.65 + 0.35 * cos(t * 120.0 + angle * 3.0 + uTime * 0.3);
    float cassiniGap = 1.0 - smoothstep(0.03, 0.005, abs(t - 0.62)) * 0.88;
    float edgeFade = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.84, t);

    vec3 col = mix(uInnerColor, uOuterColor, t) * (0.78 + 0.42 * bands);
    float alpha = edgeFade * cassiniGap * bands * fineDust * 0.72;
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

const CENTRAL_STAR_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uFlash;
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${NOISE_3D_GLSL}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    float boil = fbm3(vPosLocal * 4.5 + vec3(uTime * 0.38, -uTime * 0.26, uTime * 0.18));
    float flare = fbm3(vPosLocal * 9.0 - vec3(uTime * 0.55));

    vec3 hotCore = vec3(1.0, 0.99, 0.95);
    vec3 goldPlasma = vec3(1.0, 0.84, 0.48);
    vec3 cyanEdge = vec3(0.45, 0.84, 1.0);

    vec3 col = mix(goldPlasma, hotCore, smoothstep(0.32, 0.78, boil + flare * 0.25));
    col = mix(col, cyanEdge, fresnel * 0.65);
    col *= (0.86 + uFlash * 0.85);

    gl_FragColor = vec4(col, uReveal);
  }
`;

function createStarFlareTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 128;
    const cy = 128;
    const radial = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
    radial.addColorStop(0, 'rgba(255, 252, 240, 1)');
    radial.addColorStop(0.16, 'rgba(254, 232, 168, 0.9)');
    radial.addColorStop(0.42, 'rgba(110, 195, 255, 0.32)');
    radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, 256, 256);

    // Crisp 4-point primary + delicate diagonal diffraction spikes
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 4);
      const isPrimary = i % 2 === 0;
      const len = isPrimary ? 124 : 76;
      const thick = isPrimary ? 2.4 : 1.2;
      const spike = ctx.createLinearGradient(-len, 0, len, 0);
      spike.addColorStop(0, 'rgba(255,255,255,0)');
      spike.addColorStop(0.5, isPrimary ? 'rgba(255,250,235,0.92)' : 'rgba(186,230,253,0.52)');
      spike.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = spike;
      ctx.fillRect(-len, -thick * 0.5, len * 2, thick);
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function styleIndex(id: ModuleId): number {
  switch (id) {
    case 'visual':
      return 0;
    case 'motion':
      return 1;
    case 'code':
      return 2;
    case 'strategy':
      return 3;
  }
}

export function createCentralPulsarStar(): CentralStarRig {
  const group = new THREE.Group();
  const uniforms = {
    uTime: { value: 0 },
    uReveal: { value: 0 },
    uFlash: { value: 0 },
  };

  const starMat = new THREE.ShaderMaterial({
    vertexShader: PLANET_VERTEX,
    fragmentShader: CENTRAL_STAR_FRAGMENT,
    uniforms,
    transparent: true,
  });
  const starMesh = new THREE.Mesh(new THREE.SphereGeometry(0.68, 40, 40), starMat);
  group.add(starMesh);

  const coronaMat = new THREE.ShaderMaterial({
    vertexShader: ATMOSPHERE_VERTEX,
    fragmentShader: ATMOSPHERE_FRAGMENT,
    uniforms: {
      uColor: { value: new THREE.Color('#9cd8ff') },
      uLightDir: { value: new THREE.Vector3(0, 1, 0) },
      uIntensity: { value: 1.35 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const coronaMesh = new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 32), coronaMat);
  group.add(coronaMesh);

  const flareSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createStarFlareTexture(),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  flareSprite.scale.set(4.6, 4.6, 1);
  group.add(flareSprite);

  const hitSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 16, 16),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitSphere.name = 'core-star';
  group.add(hitSphere);

  return { group, hitSphere, starMesh, coronaMesh, flareSprite, uniforms };
}

export function createProceduralPlanet(mod: ModuleConfig): ProceduralPlanetRig {
  const idx = styleIndex(mod.id);
  const radius = idx === 1 ? 0.86 : idx === 3 ? 0.78 : idx === 0 ? 0.74 : 0.72;

  // Delicate orbital guide line
  const segments = 128;
  const orbitPts: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    orbitPts.push(new THREE.Vector3(Math.cos(a) * mod.orbitRadius, 0, Math.sin(a) * mod.orbitRadius));
  }
  const orbitGeom = new THREE.BufferGeometry().setFromPoints(orbitPts);
  const orbitLine = new THREE.LineLoop(
    orbitGeom,
    new THREE.LineBasicMaterial({
      color: new THREE.Color(mod.accentColor),
      transparent: true,
      opacity: 0.14,
    })
  );

  const group = new THREE.Group();
  const uniforms = {
    uTime: { value: 0 },
    uLightDir: { value: new THREE.Vector3(-1, 0.25, 0).normalize() },
  };

  // 1. Procedural 3D FBM Planet Body
  const surfaceMat = new THREE.ShaderMaterial({
    vertexShader: PLANET_VERTEX,
    fragmentShader: PLANET_FRAGMENT,
    uniforms: {
      uTime: uniforms.uTime,
      uLightDir: uniforms.uLightDir,
      uStyle: { value: idx },
      uAccent: { value: new THREE.Color(mod.accentColor) },
      uSecondary: { value: new THREE.Color(mod.secondaryColor) },
    },
  });
  const planetMesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 48), surfaceMat);
  planetMesh.userData = { moduleId: mod.id };
  group.add(planetMesh);

  // 2. Atmospheric Fresnel Scattering Halo
  const atmoColor =
    idx === 0
      ? '#7ca2ff'
      : idx === 1
        ? '#f6ad55'
        : idx === 2
          ? '#38bdf8'
          : '#4ade80';
  const atmoMat = new THREE.ShaderMaterial({
    vertexShader: ATMOSPHERE_VERTEX,
    fragmentShader: ATMOSPHERE_FRAGMENT,
    uniforms: {
      uColor: { value: new THREE.Color(atmoColor) },
      uLightDir: uniforms.uLightDir,
      uIntensity: { value: 1.05 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const atmoMesh = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.15, 36, 36), atmoMat);
  group.add(atmoMesh);

  // 3. Independent Cloud Shell (for visual ice world & strategy terran world)
  let cloudMesh: THREE.Mesh | null = null;
  if (idx === 0 || idx === 3) {
    const cloudMat = new THREE.ShaderMaterial({
      vertexShader: PLANET_VERTEX,
      fragmentShader: CLOUD_FRAGMENT,
      uniforms: {
        uTime: uniforms.uTime,
        uLightDir: uniforms.uLightDir,
        uColor: { value: new THREE.Color(idx === 0 ? '#e0e7ff' : '#f8fffc') },
      },
      transparent: true,
      depthWrite: false,
    });
    cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.032, 40, 40), cloudMat);
    group.add(cloudMesh);
  }

  // 4. Procedural Multi-Band Planetary Rings (Saturn-like for motion & visual, sleek ring for code)
  let ringMesh: THREE.Mesh | null = null;
  if (idx === 0 || idx === 1 || idx === 2) {
    const innerR = radius * (idx === 1 ? 1.32 : 1.38);
    const outerR = radius * (idx === 1 ? 2.25 : idx === 0 ? 1.98 : 1.82);
    const ringMat = new THREE.ShaderMaterial({
      vertexShader: RING_VERTEX,
      fragmentShader: RING_FRAGMENT,
      uniforms: {
        uInnerColor: {
          value: new THREE.Color(
            idx === 1 ? '#fde68a' : idx === 0 ? '#c7d2fe' : '#38bdf8'
          ),
        },
        uOuterColor: {
          value: new THREE.Color(
            idx === 1 ? '#fb7185' : idx === 0 ? '#818cf8' : '#34d399'
          ),
        },
        uInnerR: { value: innerR },
        uOuterR: { value: outerR },
        uTime: uniforms.uTime,
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    ringMesh = new THREE.Mesh(new THREE.RingGeometry(innerR, outerR, 96), ringMat);
    ringMesh.rotation.x = Math.PI * (idx === 1 ? 0.42 : idx === 2 ? 0.34 : 0.48);
    ringMesh.rotation.y = idx === 2 ? 0.35 : -0.18;
    group.add(ringMesh);
  }

  // 5. Tiny Orbiting Satellite Moon (for code & strategy planets)
  let moonPivot: THREE.Group | null = null;
  if (idx === 2 || idx === 3) {
    moonPivot = new THREE.Group();
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 0.17, 20, 20),
      new THREE.MeshStandardMaterial({
        color: idx === 2 ? '#bae6fd' : '#e2e8f0',
        emissive: idx === 2 ? '#0284c7' : '#334155',
        emissiveIntensity: idx === 2 ? 0.55 : 0.18,
        roughness: 0.72,
        metalness: 0.15,
      })
    );
    moon.position.set(radius * 1.95, radius * 0.25, 0);
    moonPivot.add(moon);
    group.add(moonPivot);
  }

  // Invisible generous click target
  const hitSphere = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.38, 16, 16),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitSphere.userData = { moduleId: mod.id };
  group.add(hitSphere);

  return {
    config: mod,
    group,
    hitSphere,
    planetMesh,
    cloudMesh,
    ringMesh,
    moonPivot,
    orbitLine,
    uniforms,
    angle: mod.orbitAngle,
  };
}
