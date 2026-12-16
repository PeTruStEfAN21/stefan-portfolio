import type { FormationId } from '../data/portfolioData';

export const PARTICLE_COUNT = 5400;

export interface FormationBuffers {
  positions: Float32Array;
  roles: Float32Array;
}

// Deterministic PRNG so formations look crisp and reproducible
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function sampleLine(
  t: number,
  a: [number, number, number],
  b: [number, number, number]
): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

export function buildAllFormations(): {
  map: Record<FormationId, Float32Array>;
  roles: Float32Array;
  seeds: Float32Array;
} {
  const rngRole = createRng(20261216);
  const roles = new Float32Array(PARTICLE_COUNT);
  const seeds = new Float32Array(PARTICLE_COUNT);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    roles[i] = i / PARTICLE_COUNT;
    seeds[i] = rngRole();
  }

  const ids: FormationId[] = [
    'icosa-shell',
    'kalman-helix',
    'arch-strata',
    'synapse-knot',
    'festival-galaxy',
    'tensor-hypercube',
    'acoustic-wave',
    'brutalist-monolith',
    'tactical-court',
    'hex-solar-grid',
    'zenith-ring',
    'event-horizon',
  ];

  const map = {} as Record<FormationId, Float32Array>;
  ids.forEach((id, idx) => {
    map[id] = generateFormation(id, idx * 997 + 42);
  });

  return { map, roles, seeds };
}

function generateFormation(id: FormationId, seed: number): Float32Array {
  const pos = new Float32Array(PARTICLE_COUNT * 3);
  const rand = createRng(seed);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const u = i / PARTICLE_COUNT;
    let x = 0;
    let y = 0;
    let z = 0;

    switch (id) {
      case 'icosa-shell': {
        // Fibonacci geodesic crystal sphere + dense singularity + 2 orbital rings
        if (u < 0.52) {
          const k = i / (PARTICLE_COUNT * 0.52);
          const py = 1 - k * 2;
          const r = Math.sqrt(Math.max(0, 1 - py * py));
          const theta = golden * i;
          // Facet modulation for geometric icosahedral feel
          const facet = 1 + 0.08 * Math.cos(5 * theta) * Math.sin(4 * Math.acos(py));
          const rad = 2.15 * facet;
          x = Math.cos(theta) * r * rad;
          y = py * rad;
          z = Math.sin(theta) * r * rad;
        } else if (u < 0.78) {
          const ringIdx = i % 2;
          const angle = rand() * Math.PI * 2;
          const rad = (ringIdx === 0 ? 3.05 : 3.55) + (rand() - 0.5) * 0.09;
          const cx = Math.cos(angle) * rad;
          const cz = Math.sin(angle) * rad;
          const tilt = ringIdx === 0 ? 0.48 : -0.62;
          x = cx;
          y = cz * Math.sin(tilt) + (rand() - 0.5) * 0.04;
          z = cz * Math.cos(tilt);
        } else {
          // Inner dense core + ambient halo
          const isHalo = u > 0.92;
          const rad = isHalo ? 3.9 + rand() * 2.2 : 0.42 + rand() * 0.55;
          const theta = rand() * Math.PI * 2;
          const phi = Math.acos(2 * rand() - 1);
          x = rad * Math.sin(phi) * Math.cos(theta);
          y = rad * Math.cos(phi);
          z = rad * Math.sin(phi) * Math.sin(theta);
        }
        break;
      }

      case 'kalman-helix': {
        // Double Kalman trajectory spline + 8-sensor array + silicon PCB wafer
        if (u < 0.56) {
          const strand = i % 2;
          const k = (i / (PARTICLE_COUNT * 0.56)) * Math.PI * 4.2;
          const spread = strand === 0 ? 0 : Math.PI;
          const radius = 1.25 + 0.32 * Math.sin(k * 0.5);
          x = Math.cos(k + spread) * radius + (rand() - 0.5) * 0.06;
          y = ((i / (PARTICLE_COUNT * 0.56)) - 0.5) * 4.6;
          z = Math.sin(k + spread) * radius + (rand() - 0.5) * 0.06;
        } else if (u < 0.74) {
          // Cross-rung vector state estimates between strands
          const rung = Math.floor(rand() * 22);
          const k = (rung / 22) * Math.PI * 4.2;
          const radius = 1.25 + 0.32 * Math.sin(k * 0.5);
          const lerp = rand() * 2 - 1;
          x = Math.cos(k) * radius * lerp;
          y = (rung / 22 - 0.5) * 4.6;
          z = Math.sin(k) * radius * lerp;
        } else {
          // Precision silicon wafer grid plane surrounding helix
          const gx = (Math.floor(rand() * 20) - 9.5) * 0.32;
          const gz = (Math.floor(rand() * 20) - 9.5) * 0.32;
          x = gx;
          y = -2.35 + (rand() - 0.5) * 0.05;
          z = gz;
        }
        break;
      }

      case 'arch-strata': {
        // 3 isometric horizontal production layers + vertical API photon conduits
        if (u < 0.69) {
          const layer = i % 3;
          const ly = (layer - 1) * 1.45;
          const span = 2.5 - layer * 0.22;
          const cols = 18;
          const idx = Math.floor(rand() * cols * cols);
          const r = Math.floor(idx / cols) / (cols - 1) - 0.5;
          const c = (idx % cols) / (cols - 1) - 0.5;
          x = r * span * 2 + (rand() - 0.5) * 0.05;
          y = ly + (rand() - 0.5) * 0.04;
          z = c * span * 2 + (rand() - 0.5) * 0.05;
        } else if (u < 0.9) {
          // Vertical data pillars linking the 3 tiers
          const pillars: [number, number][] = [
            [-1.5, -1.5],
            [1.5, -1.5],
            [-1.5, 1.5],
            [1.5, 1.5],
            [0, -1.5],
            [0, 1.5],
            [-1.5, 0],
            [1.5, 0],
            [0, 0],
          ];
          const [px, pz] = pillars[i % pillars.length];
          x = px + (rand() - 0.5) * 0.08;
          y = (rand() - 0.5) * 3.2;
          z = pz + (rand() - 0.5) * 0.08;
        } else {
          // Outer protective security perimeter ring (Helmet / RLS shield)
          const a = rand() * Math.PI * 2;
          const rad = 3.35 + (rand() - 0.5) * 0.12;
          x = Math.cos(a) * rad;
          y = (rand() - 0.5) * 2.6;
          z = Math.sin(a) * rad;
        }
        break;
      }

      case 'synapse-knot': {
        // (p=3, q=7) Torus Knot neural manifold + synaptic attention satellites
        if (u < 0.72) {
          const t = (i / (PARTICLE_COUNT * 0.72)) * Math.PI * 2;
          const p = 3;
          const q = 7;
          const r = 1.65 + 0.68 * Math.cos(q * t);
          const spread = 0.14;
          x = r * Math.cos(p * t) + (rand() - 0.5) * spread;
          y = 0.85 * Math.sin(q * t) + (rand() - 0.5) * spread;
          z = r * Math.sin(p * t) + (rand() - 0.5) * spread;
        } else {
          // 6 synaptic cluster nodes orbiting the manifold
          const cluster = i % 6;
          const ca = (cluster / 6) * Math.PI * 2;
          const cx = Math.cos(ca) * 2.95;
          const cy = Math.sin(ca * 2) * 0.95;
          const cz = Math.sin(ca) * 2.95;
          const lr = Math.pow(rand(), 0.6) * 0.42;
          const th = rand() * Math.PI * 2;
          const ph = Math.acos(2 * rand() - 1);
          x = cx + lr * Math.sin(ph) * Math.cos(th);
          y = cy + lr * Math.cos(ph);
          z = cz + lr * Math.sin(ph) * Math.sin(th);
        }
        break;
      }

      case 'festival-galaxy': {
        // WAVEZ: Central planet NIBIRU + 4 spiral galaxy arms + RFID Laser Gate arch
        if (u < 0.24) {
          // Planet Nibiru sphere
          const k = i / (PARTICLE_COUNT * 0.24);
          const py = 1 - k * 2;
          const r = Math.sqrt(Math.max(0, 1 - py * py));
          const th = golden * i;
          const rad = 0.98;
          x = Math.cos(th) * r * rad;
          y = py * rad;
          z = Math.sin(th) * r * rad;
        } else if (u < 0.74) {
          // 4 spiral galaxy arms with orbiting moons
          const arm = i % 4;
          const dist = 1.2 + Math.pow(rand(), 0.78) * 2.75;
          const angle = (arm / 4) * Math.PI * 2 + dist * 1.45 + (rand() - 0.5) * 0.34;
          const gx = Math.cos(angle) * dist;
          const gz = Math.sin(angle) * dist;
          const gy = (rand() - 0.5) * 0.18 * (4.1 - dist) * 0.5;
          // Tilt galaxy disc 24 deg
          const tilt = 0.42;
          x = gx;
          y = gy * Math.cos(tilt) - gz * Math.sin(tilt);
          z = gy * Math.sin(tilt) + gz * Math.cos(tilt);
        } else {
          // Physical RFID + Laser Barrier Gate Ring around the galaxy
          const a = rand() * Math.PI * 2;
          const rad = 3.25 + (rand() - 0.5) * 0.06;
          x = Math.cos(a) * rad;
          y = Math.sin(a) * rad;
          z = (rand() - 0.5) * 0.14;
        }
        break;
      }

      case 'tensor-hypercube': {
        // PetruAI: 4D Tesseract (nested inner & outer cubes + 8 diagonal struts + VRAM ring)
        const sOut = 1.95;
        const sIn = 0.92;
        const cubeVerts = (s: number): [number, number, number][] => [
          [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
          [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
        ];
        const edges: [number, number][] = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
        const vOut = cubeVerts(sOut);
        const vIn = cubeVerts(sIn);

        if (u < 0.42) {
          const [e0, e1] = edges[i % edges.length];
          const [px, py, pz] = sampleLine(rand(), vOut[e0], vOut[e1]);
          x = px + (rand() - 0.5) * 0.05;
          y = py + (rand() - 0.5) * 0.05;
          z = pz + (rand() - 0.5) * 0.05;
        } else if (u < 0.68) {
          const [e0, e1] = edges[i % edges.length];
          const [px, py, pz] = sampleLine(rand(), vIn[e0], vIn[e1]);
          x = px + (rand() - 0.5) * 0.04;
          y = py + (rand() - 0.5) * 0.04;
          z = pz + (rand() - 0.5) * 0.04;
        } else if (u < 0.84) {
          // 4D hypercube diagonal connectors
          const vIdx = i % 8;
          const [px, py, pz] = sampleLine(rand(), vIn[vIdx], vOut[vIdx]);
          x = px;
          y = py;
          z = pz;
        } else {
          // Tensor activation matrix cloud inside inner cube
          x = (Math.floor(rand() * 6) - 2.5) * 0.3;
          y = (Math.floor(rand() * 6) - 2.5) * 0.3;
          z = (Math.floor(rand() * 6) - 2.5) * 0.3;
        }
        break;
      }

      case 'acoustic-wave': {
        // Echo: 3D Spherical Harmonic Standing Sound Wave + concentric acoustic radar rings
        if (u < 0.68) {
          const k = i / (PARTICLE_COUNT * 0.68);
          const py = 1 - k * 2;
          const phi = Math.acos(py);
          const theta = golden * i;
          const harmonic =
            0.36 * Math.sin(5 * phi) * Math.cos(4 * theta) +
            0.18 * Math.cos(7 * phi);
          const rad = 1.95 + harmonic;
          x = rad * Math.sin(phi) * Math.cos(theta);
          y = rad * Math.cos(phi);
          z = rad * Math.sin(phi) * Math.sin(theta);
        } else {
          // Concentric horizontal sound-pressure wave ripples
          const ring = (i % 5) + 1;
          const rad = 0.8 + ring * 0.62;
          const a = rand() * Math.PI * 2;
          x = Math.cos(a) * rad;
          y = Math.sin(a * 6 + ring) * 0.18;
          z = Math.sin(a) * rad;
        }
        break;
      }

      case 'brutalist-monolith': {
        // UBC.ro: 4 reinforced architectural towers + internal hydraulic helical column
        if (u < 0.55) {
          const col = i % 4;
          const cx = (col % 2 === 0 ? -1 : 1) * 1.35;
          const cz = (col < 2 ? -1 : 1) * 1.35;
          const face = Math.floor(rand() * 4);
          const w = 0.38;
          let lx = (rand() - 0.5) * 2 * w;
          let lz = (rand() - 0.5) * 2 * w;
          if (face === 0) lx = -w;
          if (face === 1) lx = w;
          if (face === 2) lz = -w;
          if (face === 3) lz = w;
          x = cx + lx;
          y = (rand() - 0.5) * 4.1;
          z = cz + lz;
        } else if (u < 0.82) {
          // Central ascending hydraulic concrete spiral
          const t = rand() * Math.PI * 7;
          const rad = 0.72;
          x = Math.cos(t) * rad + (rand() - 0.5) * 0.06;
          y = (t / (Math.PI * 7) - 0.5) * 3.9;
          z = Math.sin(t) * rad + (rand() - 0.5) * 0.06;
        } else {
          // Foundation & roof slab trusses
          const slabY = i % 2 === 0 ? -2.08 : 2.08;
          x = (rand() - 0.5) * 3.6;
          y = slabY + (rand() - 0.5) * 0.05;
          z = (rand() - 0.5) * 3.6;
        }
        break;
      }

      case 'tactical-court': {
        // SIDEOUT: 6v6 tactical court grid + center net + glowing parabolic ball flight arc & impact rings
        if (u < 0.44) {
          // Court boundary & tactical zones
          const onLine = rand() < 0.65;
          if (onLine) {
            const lineType = i % 5;
            if (lineType === 0) { x = -2.5; z = (rand() - 0.5) * 2.8; }
            else if (lineType === 1) { x = 2.5; z = (rand() - 0.5) * 2.8; }
            else if (lineType === 2) { x = (rand() - 0.5) * 5.0; z = -1.4; }
            else if (lineType === 3) { x = (rand() - 0.5) * 5.0; z = 1.4; }
            else { x = (i % 2 === 0 ? -0.85 : 0.85); z = (rand() - 0.5) * 2.8; }
          } else {
            x = (rand() - 0.5) * 5.0;
            z = (rand() - 0.5) * 2.8;
          }
          y = -1.05 + (rand() - 0.5) * 0.03;
        } else if (u < 0.62) {
          // Center net mesh
          x = (rand() - 0.5) * 0.04;
          y = -1.05 + rand() * 1.35;
          z = (rand() - 0.5) * 2.9;
        } else if (u < 0.84) {
          // Parabolic ball-flight trajectory + volley sphere at apex
          if (u < 0.74) {
            const t = rand();
            x = -2.15 + t * 4.3;
            y = -0.85 + Math.sin(t * Math.PI) * 2.55 + (rand() - 0.5) * 0.07;
            z = -0.65 + t * 1.3 + (rand() - 0.5) * 0.07;
          } else {
            // Volleyball sphere near spike apex
            const th = rand() * Math.PI * 2;
            const ph = Math.acos(2 * rand() - 1);
            const r = 0.34;
            x = 0.35 + r * Math.sin(ph) * Math.cos(th);
            y = 1.55 + r * Math.cos(ph);
            z = 0.1 + r * Math.sin(ph) * Math.sin(th);
          }
        } else {
          // Impact target shockwave rings + 12 player beacons
          const ring = (i % 3) + 1;
          const a = rand() * Math.PI * 2;
          const r = ring * 0.32;
          x = 2.15 + Math.cos(a) * r;
          y = -1.02;
          z = 0.65 + Math.sin(a) * r;
        }
        break;
      }

      case 'hex-solar-grid': {
        // Loki Suite: Curved hexagonal photovoltaic lattice + orbital supply-chain ring
        if (u < 0.76) {
          // Hexagonal lattice points mapped onto a gentle parabolic solar dish
          const q = Math.floor(rand() * 15) - 7;
          const r = Math.floor(rand() * 15) - 7;
          const spacing = 0.33;
          const hx = spacing * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r) * 0.62;
          const hz = spacing * ((3 / 2) * r) * 0.62;
          const dist2 = hx * hx + hz * hz;
          const clampedScale = dist2 > 7.2 ? 2.68 / Math.sqrt(dist2) : 1;
          const fx = hx * clampedScale;
          const fz = hz * clampedScale;
          const fy = 0.16 * (fx * fx + fz * fz) - 0.95;
          // Tilt solar array toward viewer
          const tilt = 0.58;
          x = fx + (rand() - 0.5) * 0.04;
          y = fy * Math.cos(tilt) - fz * Math.sin(tilt);
          z = fy * Math.sin(tilt) + fz * Math.cos(tilt);
        } else {
          // Orbital energy & B2B procurement ring above dish
          const a = rand() * Math.PI * 2;
          const rad = 2.95 + (rand() - 0.5) * 0.12;
          x = Math.cos(a) * rad;
          y = 1.15 + Math.sin(a * 3) * 0.25;
          z = Math.sin(a) * rad;
        }
        break;
      }

      case 'zenith-ring': {
        // Archive Matrix: Wide panoramic astrolabe ring framing edges, clean dark center
        const band = i % 3;
        const baseRad = band === 0 ? 4.35 : band === 1 ? 5.35 : 6.45;
        const a = rand() * Math.PI * 2;
        const rad = baseRad + (rand() - 0.5) * 0.28;
        x = Math.cos(a) * rad;
        y = (rand() - 0.5) * 0.65;
        z = Math.sin(a) * rad;
        break;
      }

      case 'event-horizon': {
        // Contact Portal: Luminous vertical singularity horizon ring + inward accretion streams
        if (u < 0.64) {
          const a = rand() * Math.PI * 2;
          const rad = 2.85 + Math.pow(rand(), 2) * 0.45 * (i % 2 === 0 ? 1 : -0.4);
          x = Math.cos(a) * rad;
          y = Math.sin(a) * rad;
          z = (rand() - 0.5) * 0.24;
        } else {
          // Accretion spiral streams feeding the portal perimeter
          const arm = i % 6;
          const t = rand();
          const rad = 2.9 + t * 2.6;
          const a = (arm / 6) * Math.PI * 2 + t * 2.2;
          x = Math.cos(a) * rad;
          y = Math.sin(a) * rad;
          z = -t * 2.4 + (rand() - 0.5) * 0.2;
        }
        break;
      }
    }

    const idx3 = i * 3;
    pos[idx3] = x;
    pos[idx3 + 1] = y;
    pos[idx3 + 2] = z;
  }

  return pos;
}
