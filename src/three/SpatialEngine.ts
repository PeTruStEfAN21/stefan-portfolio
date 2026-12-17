import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { STAGES, type FormationId } from '../data/portfolioData';
import { buildAllFormations } from './formations';

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPosB;
  attribute float aRole;
  attribute float aSeed;

  uniform float uMix;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uPointerWorld;
  uniform float uPointerActive;

  varying float vRole;
  varying float vSeed;
  varying float vEnergy;
  varying float vDepth;

  void main() {
    vRole = aRole;
    vSeed = aSeed;

    // Smooth quintic interpolation between Formation A (position) and Formation B (aPosB)
    float t = clamp(uMix, 0.0, 1.0);
    float smoothT = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);

    vec3 basePos = mix(position, aPosB, smoothT);

    // Mid-transition orbital swirl dispersion so particles dance between 3D sculptures
    float transitBell = sin(t * 3.14159265);
    float swirlAngle = transitBell * (1.35 + aSeed * 1.4);
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec3 swirled = vec3(
      basePos.x * cs - basePos.z * sn,
      basePos.y + transitBell * sin(aSeed * 18.0 + uTime * 2.0) * 0.42,
      basePos.x * sn + basePos.z * cs
    );
    swirled += normalize(swirled + vec3(0.001)) * transitBell * (0.38 * aSeed);

    // Subtle organic breathing motion
    float breathe = sin(uTime * 1.15 + aSeed * 12.56 + swirled.y * 0.9) * 0.038;
    swirled += normalize(swirled + vec3(0.0001, 0.0002, 0.0001)) * breathe;

    // Interactive 3D cursor / finger magnetic ripple
    float distToPtr = distance(swirled, uPointerWorld);
    float influence = smoothstep(2.1, 0.0, distToPtr) * uPointerActive;
    vec3 pushDir = normalize(swirled - uPointerWorld + vec3(0.0, 0.0, 0.25));
    swirled += pushDir * influence * 0.42;

    vEnergy = clamp(transitBell * 0.65 + influence * 1.15, 0.0, 1.4);

    vec4 mvPosition = modelViewMatrix * vec4(swirled, 1.0);
    vDepth = -mvPosition.z;

    float baseSize = mix(17.5, 35.0, step(0.72, fract(aSeed * 13.7)));
    float sizeBoost = 1.0 + influence * 0.85 + transitBell * 0.25;
    gl_PointSize = clamp((baseSize * sizeBoost * uPixelRatio) / max(1.2, -mvPosition.z), 1.5, 18.0);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform float uTime;

  varying float vRole;
  varying float vSeed;
  varying float vEnergy;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp glowing core + soft halo falloff
    float core = smoothstep(0.5, 0.06, d);
    float hotCenter = smoothstep(0.22, 0.0, d);

    float pulse = 0.5 + 0.5 * sin(uTime * 1.8 + vSeed * 25.0);
    vec3 tint = mix(uColorPrimary, uColorSecondary, clamp(vRole * 0.85 + pulse * 0.2, 0.0, 1.0));
    vec3 color = mix(tint, vec3(1.0), hotCenter * 0.65 + vEnergy * 0.28);

    float depthFade = smoothstep(24.0, 4.0, vDepth);
    float alpha = core * mix(0.45, 0.96, hotCenter) * depthFade;

    gl_FragColor = vec4(color * (1.05 + vEnergy * 0.45), alpha);
  }
`;

const FRESNEL_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRESNEL_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uRimColor;
  uniform vec3 uRimSecondary;
  uniform float uTime;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - max(0.0, dot(normalize(vNormalWorld), normalize(vViewDir))), 2.65);
    float wave = 0.5 + 0.5 * sin(uTime * 1.6 + vNormalWorld.y * 4.0);
    vec3 rim = mix(uRimColor, uRimSecondary, wave);
    vec3 base = vec3(0.015, 0.022, 0.042);
    vec3 finalCol = base + rim * fresnel * 1.45;
    gl_FragColor = vec4(finalCol, 0.78 + fresnel * 0.22);
  }
`;

const GRID_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const GRID_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uGridColor;
  uniform float uTime;
  varying vec3 vWorldPos;

  void main() {
    vec2 coord = vWorldPos.xz * 0.75;
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = min(grid.x, grid.y);
    float mask = 1.0 - min(line, 1.0);

    // Major grid lines every 4 units
    vec2 majorCoord = vWorldPos.xz * 0.1875;
    vec2 majorGrid = abs(fract(majorCoord - 0.5) - 0.5) / fwidth(majorCoord);
    float majorMask = 1.0 - min(min(majorGrid.x, majorGrid.y), 1.0);

    float dist = length(vWorldPos.xz);
    float radialFade = exp(-dist * 0.095);

    // Subtle expanding sonar telemetry pulse
    float sonar = smoothstep(0.35, 0.0, abs(fract(dist * 0.08 - uTime * 0.18) - 0.5));

    float alpha = (mask * 0.09 + majorMask * 0.22 + sonar * mask * 0.16) * radialFade;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(uGridColor, alpha);
  }
`;

export interface TelemetryReadout {
  fps: number;
  camZ: string;
  stageFloat: string;
}

export class SpatialEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;

  // Groups
  private sculptureGroup: THREE.Group;
  private coreGroup: THREE.Group;
  private gimbalRings: THREE.LineLoop[] = [];
  private ringMaterials: THREE.LineBasicMaterial[] = [];

  // Shockwave pulse ring on stage transitions
  private shockwaveRing: THREE.LineLoop;
  private shockwaveMat: THREE.LineBasicMaterial;
  private shockwaveProgress = 1;

  // Morphing Particles
  private formationsMap: Record<FormationId, Float32Array>;
  private particleGeometry: THREE.BufferGeometry;
  private particleMaterial: THREE.ShaderMaterial;
  private currentAttrA: FormationId = 'icosa-shell';
  private currentAttrB: FormationId = 'icosa-shell';

  // Core & Grid Materials
  private fresnelMaterial: THREE.ShaderMaterial;
  private cageMaterial: THREE.LineBasicMaterial;
  private gridMaterial: THREE.ShaderMaterial;
  private starPoints: THREE.Points;

  // Animation & Stage interpolation
  private rafId = 0;
  private clock = new THREE.Clock();
  private targetStage = 0;
  private currentStage = 0;
  private lastDiscreteStage = 0;
  private inspectMode = false;
  private paused = false;

  // Pointer, Touch-Spin & Orbit state
  private pointerNdc = new THREE.Vector2(0, 0);
  private pointerSmooth = new THREE.Vector2(0, 0);
  private pointerWorld = new THREE.Vector3(0, 0, 0);
  private pointerActive = 0;
  private raycaster = new THREE.Raycaster();
  private dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  // Interactive sculpture spin (works via horizontal drag on mobile 3D arena & desktop!)
  private userSpinAngle = 0;
  private spinVelocity = 0;
  private isSpinningSculpture = false;
  private lastSpinX = 0;

  // Full 360 Orbit mode + 2-finger pinch zoom on mobile
  private isDraggingOrbit = false;
  private lastDragX = 0;
  private lastDragY = 0;
  private pinchStartDist: number | null = null;
  private pinchStartRadius = 6.2;
  private orbitTheta = 0.35;
  private orbitPhi = 1.38;
  private orbitRadius = 6.2;

  // Dynamic colors
  private colorPrimary = new THREE.Color('#38bdf8');
  private colorSecondary = new THREE.Color('#818cf8');
  private tmpColorA = new THREE.Color();
  private tmpColorB = new THREE.Color();
  private tmpCamPos = new THREE.Vector3();
  private tmpCamTarget = new THREE.Vector3();
  private smoothCamPos = new THREE.Vector3(0, 0.2, 10.5);
  private smoothCamTarget = new THREE.Vector3(0, 0, 0);

  // FPS telemetry callback & adaptive quality guard
  private frameCounter = 0;
  private fpsAccum = 0;
  private useBloom = true;
  private lowFpsStrikes = 0;
  private onTelemetry?: (t: TelemetryReadout) => void;

  constructor(container: HTMLElement, onTelemetry?: (t: TelemetryReadout) => void) {
    this.container = container;
    this.onTelemetry = onTelemetry;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isSmallMobile = width < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, isSmallMobile ? 1.75 : 2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !isSmallMobile,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.renderer.setClearColor(0x030408, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x030408, 0.03);

    this.camera = new THREE.PerspectiveCamera(width < 768 ? 50 : 44, width / height, 0.1, 120);
    this.camera.position.copy(this.smoothCamPos);

    // Post-processing pipeline with subtle HDR bloom
    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.56,
      0.46,
      0.24
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Detect software rasterizer up front for instant 60fps fallback
    const gl = this.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererInfo = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    if (/SwiftShader|Software|Basic Render/i.test(rendererInfo)) {
      this.useBloom = false;
      this.renderer.setPixelRatio(1);
    }

    // Build all 12 3D point-cloud sculptures
    const { map, roles, seeds } = buildAllFormations();
    this.formationsMap = map;

    this.sculptureGroup = new THREE.Group();
    this.scene.add(this.sculptureGroup);

    // 1. GPU Morphing Particle Sculpture
    this.particleGeometry = new THREE.BufferGeometry();
    this.particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(this.formationsMap['icosa-shell']), 3)
    );
    this.particleGeometry.setAttribute(
      'aPosB',
      new THREE.BufferAttribute(new Float32Array(this.formationsMap['icosa-shell']), 3)
    );
    this.particleGeometry.setAttribute('aRole', new THREE.BufferAttribute(roles, 1));
    this.particleGeometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMix: { value: 0 },
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uColorPrimary: { value: this.colorPrimary.clone() },
        uColorSecondary: { value: this.colorSecondary.clone() },
        uPointerWorld: { value: new THREE.Vector3(0, 0, 0) },
        uPointerActive: { value: 0 },
      },
    });

    const particleSystem = new THREE.Points(this.particleGeometry, this.particleMaterial);
    particleSystem.frustumCulled = false;
    this.sculptureGroup.add(particleSystem);

    // 2. Central Holographic Fresnel Core + Precision Wireframe Gimbal
    this.coreGroup = new THREE.Group();
    this.sculptureGroup.add(this.coreGroup);

    const innerGeo = new THREE.IcosahedronGeometry(0.72, 1);
    this.fresnelMaterial = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uRimColor: { value: this.colorPrimary.clone() },
        uRimSecondary: { value: this.colorSecondary.clone() },
        uTime: { value: 0 },
      },
    });
    const innerMesh = new THREE.Mesh(innerGeo, this.fresnelMaterial);
    this.coreGroup.add(innerMesh);

    const outerCageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.94, 0));
    this.cageMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
    });
    const outerCage = new THREE.LineSegments(outerCageGeo, this.cageMaterial);
    this.coreGroup.add(outerCage);

    // 3 Gimbal Astrolabe Telemetry Rings
    const ringRadii = [1.45, 2.28, 3.1];
    const ringOpacities = [0.34, 0.22, 0.14];
    ringRadii.forEach((rad, rIdx) => {
      const segs = 96;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s < segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rad, Math.sin(a) * rad, 0));
      }
      const rGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const rMat = new THREE.LineBasicMaterial({
        color: rIdx % 2 === 0 ? 0x38bdf8 : 0x818cf8,
        transparent: true,
        opacity: ringOpacities[rIdx],
      });
      const loop = new THREE.LineLoop(rGeo, rMat);
      loop.rotation.set(rIdx * 0.72 + 0.3, rIdx * 0.54, rIdx * 0.25);
      this.coreGroup.add(loop);
      this.gimbalRings.push(loop);
      this.ringMaterials.push(rMat);
    });

    // Expanding Holographic Shockwave Ring triggered on chapter transitions
    const swPts: THREE.Vector3[] = [];
    for (let s = 0; s < 96; s++) {
      const a = (s / 96) * Math.PI * 2;
      swPts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    }
    const swGeo = new THREE.BufferGeometry().setFromPoints(swPts);
    this.shockwaveMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
    });
    this.shockwaveRing = new THREE.LineLoop(swGeo, this.shockwaveMat);
    this.shockwaveRing.rotation.x = 0.28;
    this.sculptureGroup.add(this.shockwaveRing);

    // 3. Perspective Infinite Telemetry Floor Grid
    const gridGeo = new THREE.PlaneGeometry(70, 70, 1, 1);
    gridGeo.rotateX(-Math.PI / 2);
    this.gridMaterial = new THREE.ShaderMaterial({
      vertexShader: GRID_VERTEX_SHADER,
      fragmentShader: GRID_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uGridColor: { value: this.colorPrimary.clone() },
        uTime: { value: 0 },
      },
    });
    const gridMesh = new THREE.Mesh(gridGeo, this.gridMaterial);
    gridMesh.position.y = -3.65;
    this.scene.add(gridMesh);

    // 4. Deep-Space Ambient Star Dust
    this.starPoints = this.createAmbientStars();
    this.scene.add(this.starPoints);

    this.bindEvents();
    this.animate();
  }

  private createAmbientStars(): THREE.Points {
    const count = 1600;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 10 + Math.random() * 34;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.65;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.055,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    return new THREE.Points(geo, mat);
  }

  public setTargetStage(stageFloat: number): void {
    const clamped = Math.max(0, Math.min(STAGES.length - 1, stageFloat));
    const nextDiscrete = Math.round(clamped);
    if (nextDiscrete !== this.lastDiscreteStage) {
      this.lastDiscreteStage = nextDiscrete;
      this.shockwaveProgress = 0;
    }
    this.targetStage = clamped;
  }

  public setInspectMode(enabled: boolean): void {
    this.inspectMode = enabled;
    if (enabled) {
      this.orbitRadius = this.camera.aspect < 1 ? 8.0 : 6.2;
    }
  }

  public setPaused(paused: boolean): void {
    if (this.paused === paused) return;
    this.paused = paused;
    if (!paused) {
      this.clock.getDelta();
      this.animate();
    } else {
      cancelAnimationFrame(this.rafId);
    }
  }

  public zoomOrbit(delta: number): void {
    if (!this.inspectMode) return;
    this.orbitRadius = Math.max(3.1, Math.min(13.5, this.orbitRadius + delta * 0.0045));
  }

  public nudgeSpin(deltaX: number): void {
    this.spinVelocity += deltaX * 0.0042;
    this.pointerActive = 1;
  }

  private updateFormationBuffers(formA: FormationId, formB: FormationId): void {
    if (this.currentAttrA !== formA) {
      const posAttr = this.particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      posAttr.copyArray(this.formationsMap[formA]);
      posAttr.needsUpdate = true;
      this.currentAttrA = formA;
    }
    if (this.currentAttrB !== formB) {
      const posBAttr = this.particleGeometry.getAttribute('aPosB') as THREE.BufferAttribute;
      posBAttr.copyArray(this.formationsMap[formB]);
      posBAttr.needsUpdate = true;
      this.currentAttrB = formB;
    }
  }

  private onPointerMove = (e: PointerEvent): void => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.pointerNdc.x = (e.clientX / w) * 2 - 1;
    this.pointerNdc.y = -(e.clientY / h) * 2 + 1;
    this.pointerActive = 1;

    if (this.inspectMode && this.isDraggingOrbit) {
      const dx = e.clientX - this.lastDragX;
      const dy = e.clientY - this.lastDragY;
      this.lastDragX = e.clientX;
      this.lastDragY = e.clientY;
      this.orbitTheta -= dx * 0.0065;
      this.orbitPhi = Math.max(0.28, Math.min(Math.PI - 0.28, this.orbitPhi - dy * 0.0065));
    } else if (!this.inspectMode && this.isSpinningSculpture) {
      const dx = e.clientX - this.lastSpinX;
      this.lastSpinX = e.clientX;
      this.spinVelocity = dx * 0.011;
      this.userSpinAngle += dx * 0.0075;
    }
  };

  private onPointerDown = (e: PointerEvent): void => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.pointerNdc.x = (e.clientX / w) * 2 - 1;
    this.pointerNdc.y = -(e.clientY / h) * 2 + 1;
    this.pointerActive = 1;

    if (this.inspectMode) {
      this.isDraggingOrbit = true;
      this.lastDragX = e.clientX;
      this.lastDragY = e.clientY;
    } else if (e.target === this.renderer.domElement) {
      this.isSpinningSculpture = true;
      this.lastSpinX = e.clientX;
    }
  };

  private onPointerUp = (): void => {
    this.isDraggingOrbit = false;
    this.isSpinningSculpture = false;
  };

  private onTouchStart = (e: TouchEvent): void => {
    if (e.touches.length === 2 && this.inspectMode) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      this.pinchStartDist = Math.hypot(dx, dy);
      this.pinchStartRadius = this.orbitRadius;
    } else if (e.touches.length === 1) {
      const t = e.touches[0];
      this.pointerNdc.x = (t.clientX / (window.innerWidth || 1)) * 2 - 1;
      this.pointerNdc.y = -(t.clientY / (window.innerHeight || 1)) * 2 + 1;
      this.pointerActive = 1;
    }
  };

  private onTouchMove = (e: TouchEvent): void => {
    if (e.touches.length === 2 && this.inspectMode && this.pinchStartDist) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const scale = this.pinchStartDist / Math.max(20, dist);
      this.orbitRadius = Math.max(3.2, Math.min(13.5, this.pinchStartRadius * scale));
    }
  };

  private onTouchEnd = (): void => {
    this.pinchStartDist = null;
  };

  private onResize = (): void => {
    if (!this.container) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const isSmallMobile = w < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, isSmallMobile ? 1.75 : 2);

    this.camera.fov = w < 768 ? 50 : 44;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
    this.particleMaterial.uniforms.uPixelRatio.value = dpr;
  };

  private bindEvents(): void {
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp, { passive: true });
    window.addEventListener('touchstart', this.onTouchStart, { passive: true });
    window.addEventListener('touchmove', this.onTouchMove, { passive: true });
    window.addEventListener('touchend', this.onTouchEnd, { passive: true });
    window.addEventListener('resize', this.onResize);
  }

  private animate = (): void => {
    if (this.paused) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smoothly damp currentStage toward targetStage
    const dampSpeed = 4.6;
    this.currentStage += (this.targetStage - this.currentStage) * (1 - Math.exp(-dampSpeed * dt));
    if (Math.abs(this.targetStage - this.currentStage) < 0.0005) {
      this.currentStage = this.targetStage;
    }

    const idxA = Math.max(0, Math.min(STAGES.length - 1, Math.floor(this.currentStage)));
    const idxB = Math.max(0, Math.min(STAGES.length - 1, Math.ceil(this.currentStage)));
    const fract = idxA === idxB ? 0 : this.currentStage - idxA;

    const stageA = STAGES[idxA];
    const stageB = STAGES[idxB];

    // Update GPU morph target buffers & mix uniform
    this.updateFormationBuffers(stageA.formation, stageB.formation);
    this.particleMaterial.uniforms.uMix.value = fract;
    this.particleMaterial.uniforms.uTime.value = elapsed;
    this.fresnelMaterial.uniforms.uTime.value = elapsed;
    this.gridMaterial.uniforms.uTime.value = elapsed;

    // Smoothly interpolate dynamic accent colors
    this.tmpColorA.set(stageA.accent);
    this.tmpColorB.set(stageB.accent);
    this.colorPrimary.copy(this.tmpColorA).lerp(this.tmpColorB, fract);

    this.tmpColorA.set(stageA.secondaryAccent);
    this.tmpColorB.set(stageB.secondaryAccent);
    this.colorSecondary.copy(this.tmpColorA).lerp(this.tmpColorB, fract);

    (this.particleMaterial.uniforms.uColorPrimary.value as THREE.Color).copy(this.colorPrimary);
    (this.particleMaterial.uniforms.uColorSecondary.value as THREE.Color).copy(this.colorSecondary);
    (this.fresnelMaterial.uniforms.uRimColor.value as THREE.Color).copy(this.colorPrimary);
    (this.fresnelMaterial.uniforms.uRimSecondary.value as THREE.Color).copy(this.colorSecondary);
    (this.gridMaterial.uniforms.uGridColor.value as THREE.Color).copy(this.colorPrimary);
    this.cageMaterial.color.copy(this.colorPrimary);
    this.shockwaveMat.color.copy(this.colorPrimary);
    this.ringMaterials.forEach((rm, idx) => {
      rm.color.copy(idx % 2 === 0 ? this.colorPrimary : this.colorSecondary);
    });

    // Expanding shockwave ring animation
    if (this.shockwaveProgress < 1) {
      this.shockwaveProgress = Math.min(1, this.shockwaveProgress + dt * 1.15);
      const easeOut = 1 - Math.pow(1 - this.shockwaveProgress, 3);
      const rad = 0.8 + easeOut * 4.8;
      this.shockwaveRing.scale.setScalar(rad);
      this.shockwaveMat.opacity = (1 - easeOut) * 0.58;
    } else {
      this.shockwaveMat.opacity = 0;
    }

    // Smooth pointer parallax + user touch/drag spin momentum
    this.pointerSmooth.lerp(this.pointerNdc, 1 - Math.exp(-7.0 * dt));
    this.pointerActive = Math.max(0, this.pointerActive - dt * 0.35);

    if (!this.isSpinningSculpture) {
      this.userSpinAngle += this.spinVelocity;
      this.spinVelocity *= Math.pow(0.06, dt); // silky rotational inertia decay
    }

    // Responsive Sculpture Framing:
    // - Desktop (aspect >= 1.05): sculpture sits on opposite side of left/right glass card
    // - Mobile Portrait (aspect < 1.05): Story & Flagship cards dock to the bottom half,
    //   so sculpture elevates cleanly into the unobstructed Top 42% Hologram Window!
    const aspect = this.camera.aspect;
    const isDesktop = aspect >= 1.05;

    const stageOffset = (s: (typeof STAGES)[number]): [number, number, number] => {
      if (this.inspectMode) return [0, 0, 1];
      if (!isDesktop) {
        if (s.kind === 'story' || s.kind === 'flagship') {
          // Elevate into upper 42% hologram window on portrait phones & scale to fit narrow width
          return [0, 2.05, 0.72];
        }
        if (s.kind === 'hero') {
          return [0, 0.35, 0.82];
        }
        if (s.kind === 'contact') {
          return [0, 0.15, 0.78];
        }
        return [0, 0, 0.85];
      }
      if (s.alignment === 'left') return [1.95, 0.05, 1];
      if (s.alignment === 'right') return [-1.95, 0.05, 1];
      return [0, 0, 1];
    };

    const [offAx, offAy, scA] = stageOffset(stageA);
    const [offBx, offBy, scB] = stageOffset(stageB);
    const targetGroupX = THREE.MathUtils.lerp(offAx, offBx, fract);
    const targetGroupY = THREE.MathUtils.lerp(offAy, offBy, fract);
    const targetGroupScale = THREE.MathUtils.lerp(scA, scB, fract);

    this.sculptureGroup.position.x +=
      (targetGroupX - this.sculptureGroup.position.x) * (1 - Math.exp(-5.5 * dt));
    this.sculptureGroup.position.y +=
      (targetGroupY - this.sculptureGroup.position.y) * (1 - Math.exp(-5.5 * dt));

    const curGrpScale = this.sculptureGroup.scale.x;
    this.sculptureGroup.scale.setScalar(
      curGrpScale + (targetGroupScale - curGrpScale) * (1 - Math.exp(-5.5 * dt))
    );

    // Continuous rotation + interactive user touch/mouse spin + pointer tilt
    this.sculptureGroup.rotation.y = elapsed * 0.15 + this.userSpinAngle + this.pointerSmooth.x * 0.22;
    this.sculptureGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.06 - this.pointerSmooth.y * 0.14;

    // Core scale & gimbal counter-rotations
    const targetCoreScale = THREE.MathUtils.lerp(stageA.coreScale, stageB.coreScale, fract);
    const currentScale = this.coreGroup.scale.x;
    const nextScale = currentScale + (targetCoreScale - currentScale) * (1 - Math.exp(-5.5 * dt));
    this.coreGroup.scale.setScalar(nextScale);
    this.coreGroup.rotation.y = -elapsed * 0.32;
    this.coreGroup.rotation.z = elapsed * 0.18;

    this.gimbalRings.forEach((ring, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      ring.rotation.x += dt * 0.24 * dir;
      ring.rotation.y += dt * 0.19 * (idx + 1) * 0.5;
    });

    // Camera flight spline vs Free 3D Orbit Inspection
    if (this.inspectMode) {
      const sinPhi = Math.sin(this.orbitPhi);
      this.tmpCamPos.set(
        this.orbitRadius * sinPhi * Math.sin(this.orbitTheta),
        this.orbitRadius * Math.cos(this.orbitPhi),
        this.orbitRadius * sinPhi * Math.cos(this.orbitTheta)
      );
      this.tmpCamTarget.set(0, 0, 0);
    } else {
      const mobilePullback = isDesktop ? 1.0 : Math.min(1.48, 1.05 / Math.max(0.45, aspect) * 0.62 + 0.52);
      this.tmpCamPos.set(
        THREE.MathUtils.lerp(stageA.cameraPos[0], stageB.cameraPos[0], fract) * (isDesktop ? 0.55 : 0.18) +
          this.pointerSmooth.x * (isDesktop ? 0.45 : 0.2),
        THREE.MathUtils.lerp(stageA.cameraPos[1], stageB.cameraPos[1], fract) * (isDesktop ? 1.0 : 0.45) +
          this.pointerSmooth.y * (isDesktop ? 0.32 : 0.15),
        THREE.MathUtils.lerp(stageA.cameraPos[2], stageB.cameraPos[2], fract) * mobilePullback
      );
      this.tmpCamTarget.set(
        this.sculptureGroup.position.x * 0.28,
        isDesktop
          ? THREE.MathUtils.lerp(stageA.cameraTarget[1], stageB.cameraTarget[1], fract)
          : 0.15,
        0
      );
    }

    this.smoothCamPos.lerp(this.tmpCamPos, 1 - Math.exp(-4.8 * dt));
    this.smoothCamTarget.lerp(this.tmpCamTarget, 1 - Math.exp(-5.8 * dt));
    this.camera.position.copy(this.smoothCamPos);
    this.camera.lookAt(this.smoothCamTarget);

    // Raycast cursor/finger into sculpture local coordinates for particle magnetic ripple
    this.raycaster.setFromCamera(this.pointerSmooth, this.camera);
    this.dragPlane.setFromNormalAndCoplanarPoint(
      this.camera.getWorldDirection(new THREE.Vector3()).negate(),
      this.sculptureGroup.position
    );
    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.pointerWorld)) {
      const localPtr = this.sculptureGroup.worldToLocal(this.pointerWorld.clone());
      (this.particleMaterial.uniforms.uPointerWorld.value as THREE.Vector3).copy(localPtr);
    }
    this.particleMaterial.uniforms.uPointerActive.value = this.pointerActive;

    // Ambient starfield drift
    this.starPoints.rotation.y = elapsed * 0.018;

    if (this.useBloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    // Emit HUD telemetry ~3 times per second & adapt quality if sustained low FPS
    this.frameCounter++;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.35) {
      const measuredFps = Math.min(240, Math.round(this.frameCounter / this.fpsAccum));
      if (this.useBloom && measuredFps < 26) {
        this.lowFpsStrikes++;
        if (this.lowFpsStrikes >= 3) {
          this.useBloom = false;
          this.renderer.setPixelRatio(1);
        }
      } else {
        this.lowFpsStrikes = 0;
      }

      if (this.onTelemetry) {
        this.onTelemetry({
          fps: measuredFps,
          camZ: this.camera.position.z.toFixed(2),
          stageFloat: this.currentStage.toFixed(2),
        });
      }
      this.frameCounter = 0;
      this.fpsAccum = 0;
    }
  };

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('touchstart', this.onTouchStart);
    window.removeEventListener('touchmove', this.onTouchMove);
    window.removeEventListener('touchend', this.onTouchEnd);
    window.removeEventListener('resize', this.onResize);

    this.particleGeometry.dispose();
    this.particleMaterial.dispose();
    this.fresnelMaterial.dispose();
    this.cageMaterial.dispose();
    this.shockwaveMat.dispose();
    this.gridMaterial.dispose();
    this.composer.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
