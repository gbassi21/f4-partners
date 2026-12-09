'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { COASTLINES, isLand } from '@/lib/worldLand';

const R = 2.12;

/**
 * Converte latitude (-90..+90) e longitude (-180..+180) em coordenadas 3D (sistema destro Three.js):
 * - (0°, 0°) aponta para +Z (frente)
 * - Leste (+lon) aponta para +X (direita), Oeste (-lon) para -X (esquerda)
 * - Norte (+lat) aponta para +Y (cima), Sul (-lat) para -Y (baixo)
 */
function latLonToVec3(lat: number, lon: number, radius = R): THREE.Vector3 {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lon * Math.PI) / 180;
  const cosLat = Math.cos(latRad);
  return new THREE.Vector3(
    radius * cosLat * Math.sin(lonRad),
    radius * Math.sin(latRad),
    radius * cosLat * Math.cos(lonRad)
  );
}

type FinancialHub = {
  name: string;
  lat: number;
  lon: number;
  primary?: boolean;
};

// Principais centros financeiros globais (coordenadas geográficas reais)
const FINANCIAL_HUBS: FinancialHub[] = [
  { name: 'São Paulo (B3)', lat: -23.55, lon: -46.63, primary: true },      // 0
  { name: 'Nova York (NYSE/Nasdaq)', lat: 40.71, lon: -74.01, primary: true }, // 1
  { name: 'Chicago (CME)', lat: 41.88, lon: -87.63 },                        // 2
  { name: 'Londres (LSE)', lat: 51.51, lon: -0.13, primary: true },          // 3
  { name: 'Zurique (SIX)', lat: 47.38, lon: 8.54, primary: true },           // 4
  { name: 'Frankfurt (ECB)', lat: 50.11, lon: 8.68 },                        // 5
  { name: 'Dubai (DIFC)', lat: 25.2, lon: 55.27 },                           // 6
  { name: 'Singapura (SGX)', lat: 1.35, lon: 103.82, primary: true },        // 7
  { name: 'Hong Kong (HKEX)', lat: 22.32, lon: 114.17 },                     // 8
  { name: 'Xangai (SSE)', lat: 31.23, lon: 121.47 },                         // 9
  { name: 'Tóquio (JPX)', lat: 35.68, lon: 139.65, primary: true },          // 10
  { name: 'Sydney (ASX)', lat: -33.87, lon: 151.21 }                         // 11
];

// Corredores reais entre grandes mercados financeiros [origem, destino]
const CORRIDORS: [number, number][] = [
  [0, 1],  // São Paulo -> Nova York
  [0, 3],  // São Paulo -> Londres
  [0, 4],  // São Paulo -> Zurique
  [1, 2],  // Nova York -> Chicago
  [1, 3],  // Nova York -> Londres
  [1, 4],  // Nova York -> Zurique
  [1, 10], // Nova York -> Tóquio
  [3, 5],  // Londres -> Frankfurt
  [4, 6],  // Zurique -> Dubai
  [3, 7],  // Londres -> Singapura
  [6, 7],  // Dubai -> Singapura
  [7, 8],  // Singapura -> Hong Kong
  [8, 9],  // Hong Kong -> Xangai
  [8, 10], // Hong Kong -> Tóquio
  [7, 11], // Singapura -> Sydney
  [10, 11] // Tóquio -> Sydney
];

/** Interpola um arco de grande círculo elevado acima da superfície esférica (nunca atravessa o interior do globo) */
function buildGreatCircleArc(latA: number, lonA: number, latB: number, lonB: number, segments = 64): THREE.CatmullRomCurve3 {
  const uA = latLonToVec3(latA, lonA, 1).normalize();
  const uB = latLonToVec3(latB, lonB, 1).normalize();
  const dot = THREE.MathUtils.clamp(uA.dot(uB), -1, 1);
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);
  // Altura proporcional à distância angular entre os mercados financeiros
  const peakBoost = 0.055 + (omega / Math.PI) * 0.26;

  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    let dir: THREE.Vector3;
    if (sinOmega < 1e-4) {
      dir = uA.clone().lerp(uB, t).normalize();
    } else {
      const wA = Math.sin((1 - t) * omega) / sinOmega;
      const wB = Math.sin(t * omega) / sinOmega;
      dir = uA.clone().multiplyScalar(wA).addScaledVector(uB, wB).normalize();
    }
    const altitude = R * (1.005 + peakBoost * Math.sin(Math.PI * t));
    pts.push(dir.multiplyScalar(altitude));
  }
  return new THREE.CatmullRomCurve3(pts);
}

/** Bolinha luminosa (com cauda suave) saindo de um grande centro financeiro até outro */
function CorridorPulse({
  curve,
  offset,
  speed,
  accent
}: {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  speed: number;
  accent: string;
}) {
  const headRef = useRef<THREE.Mesh>(null);
  const tail1Ref = useRef<THREE.Mesh>(null);
  const tail2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const raw = (clock.elapsedTime * speed + offset) % 1.18;
    const active = raw <= 1;
    if (headRef.current) {
      headRef.current.visible = active;
      if (active) headRef.current.position.copy(curve.getPointAt(raw));
    }
    if (tail1Ref.current) {
      const t1 = raw - 0.022;
      const v1 = active && t1 >= 0;
      tail1Ref.current.visible = v1;
      if (v1) tail1Ref.current.position.copy(curve.getPointAt(t1));
    }
    if (tail2Ref.current) {
      const t2 = raw - 0.045;
      const v2 = active && t2 >= 0;
      tail2Ref.current.visible = v2;
      if (v2) tail2Ref.current.position.copy(curve.getPointAt(t2));
    }
  });

  return (
    <group>
      <mesh ref={headRef}>
        <sphereGeometry args={[0.036, 12, 12]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh ref={tail1Ref}>
        <sphereGeometry args={[0.023, 8, 8]} />
        <meshBasicMaterial color="#C9A86A" transparent opacity={0.62} />
      </mesh>
      <mesh ref={tail2Ref}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial color="#C9A86A" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

/** Marcador luminoso e onda de pulso tangente à superfície em cada grande mercado financeiro */
function HubBeacon({ hub, index, still }: { hub: FinancialHub; index: number; still: boolean }) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { pos, pinLine, quat } = useMemo(() => {
    const surface = latLonToVec3(hub.lat, hub.lon, R * 1.006);
    const top = latLonToVec3(hub.lat, hub.lon, R * (hub.primary ? 1.055 : 1.035));
    const normal = surface.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    const geo = new THREE.BufferGeometry().setFromPoints([surface, top]);
    const mat = new THREE.LineBasicMaterial({
      color: hub.primary ? '#F1DDB4' : '#C9A86A',
      transparent: true,
      opacity: hub.primary ? 0.75 : 0.45
    });
    return { pos: surface, pinLine: new THREE.Line(geo, mat), quat: q };
  }, [hub.lat, hub.lon, hub.primary]);

  useFrame(({ clock }) => {
    if (still || !pulseRef.current) return;
    const phase = (clock.elapsedTime * 0.55 + index * 0.21) % 1;
    const s = 1 + phase * (hub.primary ? 2.6 : 1.9);
    pulseRef.current.scale.set(s, s, 1);
    const mat = pulseRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - phase) * (hub.primary ? 0.7 : 0.42);
  });

  return (
    <group>
      <primitive object={pinLine} />
      {/* Ponto central do mercado financeiro */}
      <mesh position={pos}>
        <sphereGeometry args={[hub.primary ? 0.036 : 0.026, 14, 14]} />
        <meshBasicMaterial color={hub.primary ? '#F8E7C1' : '#C9A86A'} />
      </mesh>
      {/* Anel fixo de base na coordenada exata */}
      <mesh position={pos} quaternion={quat}>
        <ringGeometry args={[0.042, 0.055, 24]} />
        <meshBasicMaterial
          color={index === 0 ? '#10B981' : '#C9A86A'}
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Onda de radar pulsante quando saem as bolinhas */}
      {!still && (
        <mesh ref={pulseRef} position={pos} quaternion={quat}>
          <ringGeometry args={[0.045, 0.058, 28]} />
          <meshBasicMaterial
            color={index === 0 ? '#10B981' : '#E3CCA0'}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

function Globe({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);

  // 1. Pontos densos filtrados pela máscara geográfica real dos continentes (Natural Earth)
  const landPoints = useMemo(() => {
    const candidates = 28000;
    const coords: number[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < candidates; i++) {
      const uy = 1 - (i / (candidates - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - uy * uy));
      const theta = i * goldenAngle;
      const ux = Math.cos(theta) * rad;
      const uz = Math.sin(theta) * rad;

      const lat = (Math.asin(THREE.MathUtils.clamp(uy, -1, 1)) * 180) / Math.PI;
      if (lat < -62) continue; // Oculta calota polar antártica extrema para estética limpa
      const lon = (Math.atan2(ux, uz) * 180) / Math.PI;

      if (isLand(lat, lon)) {
        coords.push(ux * R, uy * R, uz * R);
      }
    }
    return new Float32Array(coords);
  }, []);

  // 2. Contornos costeiros reais dos continentes em segmentos 3D sutis
  const coastSegments = useMemo(() => {
    const segs: number[] = [];
    for (const ringCoords of COASTLINES) {
      for (let i = 0; i < ringCoords.length - 1; i++) {
        const [lat1, lon1] = ringCoords[i];
        const [lat2, lon2] = ringCoords[i + 1];
        if (lat1 < -62 && lat2 < -62) continue;
        if (Math.abs(lon1 - lon2) > 90) continue; // Evita cruzar o antimeridiano
        const a = latLonToVec3(lat1, lon1, R * 1.002);
        const b = latLonToVec3(lat2, lon2, R * 1.002);
        segs.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
    const mat = new THREE.LineBasicMaterial({
      color: '#C9A86A',
      transparent: true,
      opacity: 0.26
    });
    return new THREE.LineSegments(geo, mat);
  }, []);

  // 3. Grade oceânica sutil (paralelos e meridianos a cada 30°) para percepção esférica
  const graticule = useMemo(() => {
    const segs: number[] = [];
    const rGrid = R * 0.998;
    for (let lat = -60; lat <= 60; lat += 30) {
      for (let lon = -180; lon < 180; lon += 6) {
        const a = latLonToVec3(lat, lon, rGrid);
        const b = latLonToVec3(lat, lon + 6, rGrid);
        segs.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    for (let lon = -180; lon < 180; lon += 30) {
      for (let lat = -60; lat < 75; lat += 5) {
        const a = latLonToVec3(lat, lon, rGrid);
        const b = latLonToVec3(lat + 5, lon, rGrid);
        segs.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
    const mat = new THREE.LineBasicMaterial({
      color: '#334155',
      transparent: true,
      opacity: 0.22
    });
    return new THREE.LineSegments(geo, mat);
  }, []);

  // 4. Arcos entre os 12 centros financeiros globais
  const corridors = useMemo(
    () =>
      CORRIDORS.map(([fromIdx, toIdx], i) => {
        const hubA = FINANCIAL_HUBS[fromIdx];
        const hubB = FINANCIAL_HUBS[toIdx];
        const curve = buildGreatCircleArc(hubA.lat, hubA.lon, hubB.lat, hubB.lon, 64);
        const fromBrazil = fromIdx === 0;
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(64)),
          new THREE.LineBasicMaterial({
            color: fromBrazil ? '#E3CCA0' : '#C9A86A',
            transparent: true,
            opacity: fromBrazil ? 0.52 : 0.3
          })
        );
        return {
          curve,
          line,
          accent: fromBrazil ? '#10B981' : '#F6E5C0',
          offset: (i * 0.19) % 1,
          speed: 0.13 + (i % 4) * 0.025
        };
      }),
    []
  );

  useFrame((state, dt) => {
    if (still) return;
    const g = group.current;
    if (!g) return;
    g.rotation.y += dt * 0.095;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.2 + state.pointer.y * 0.18, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, state.pointer.x * 0.2, 0.04);
    if (ring.current) ring.current.rotation.z += dt * 0.14;
  });

  return (
    // Inicia com rotação y=0.45 (~Atlântico: Brasil, EUA e Europa visíveis logo na abertura)
    <group ref={group} rotation={[0.2, 0.45, 0.06]}>
      {/* Esfera oceânica opaca que oculta o hemisfério de trás com precisão no Z-buffer */}
      <mesh>
        <sphereGeometry args={[R * 0.99, 64, 64]} />
        <meshBasicMaterial color="#070C18" />
      </mesh>

      {/* Halo atmosférico discreto na borda do planeta */}
      <mesh renderOrder={0}>
        <sphereGeometry args={[R * 1.035, 48, 48]} />
        <meshBasicMaterial color="#C9A86A" transparent opacity={0.045} side={THREE.BackSide} />
      </mesh>

      {/* Grade oceânica de meridianos/paralelos */}
      <primitive object={graticule} />

      {/* Contornos costeiros reais dos continentes */}
      <primitive object={coastSegments} />

      {/* Matriz de pontos luminosos formando os continentes reais */}
      <points renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[landPoints, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color="#D6DFEC"
          transparent
          opacity={0.88}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Marcadores nos 12 grandes centros financeiros */}
      {FINANCIAL_HUBS.map((hub, idx) => (
        <HubBeacon key={hub.name} hub={hub} index={idx} still={still} />
      ))}

      {/* Arcos de grande círculo e bolinhas luminosas viajando entre mercados financeiros */}
      {corridors.map((c, i) => (
        <primitive key={`arc-${i}`} object={c.line} />
      ))}
      {!still &&
        corridors.map((c, i) => (
          <CorridorPulse
            key={`pulse-a-${i}`}
            curve={c.curve}
            offset={c.offset}
            speed={c.speed}
            accent={c.accent}
          />
        ))}
      {!still &&
        corridors
          .filter((_, i) => i < 6)
          .map((c, i) => (
            <CorridorPulse
              key={`pulse-b-${i}`}
              curve={c.curve}
              offset={(c.offset + 0.52) % 1}
              speed={c.speed}
              accent="#F6E5C0"
            />
          ))}

      {/* Órbitas sutis de enquadramento */}
      <mesh ref={ring} rotation={[Math.PI / 2.25, 0, 0]}>
        <torusGeometry args={[R * 1.27, 0.004, 8, 180]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, 0.38, 0]}>
        <torusGeometry args={[R * 1.42, 0.0028, 8, 180]} />
        <meshBasicMaterial color="#C9A86A" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Globo estático (SVG): alternativa para navegadores sem WebGL        */
/* ------------------------------------------------------------------ */

const STATIC_VIEW = { lat0: 15, lon0: -30 };
const SVG_C = 500; // centro do viewBox 1000x1000
const SVG_R = 400; // raio do globo no viewBox

type StaticPoint = { x: number; y: number; z: number };

/** Projeção ortográfica: devolve o vetor unitário no referencial da câmera (z aponta para quem vê). */
function projectStatic(lat: number, lon: number): StaticPoint {
  const phi = (lat * Math.PI) / 180;
  const lam = ((lon - STATIC_VIEW.lon0) * Math.PI) / 180;
  const phi0 = (STATIC_VIEW.lat0 * Math.PI) / 180;
  return {
    x: Math.cos(phi) * Math.sin(lam),
    y: Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam),
    z: Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam)
  };
}

function svgX(x: number, radius = 1): number {
  return SVG_C + x * SVG_R * radius;
}

function svgY(y: number, radius = 1): number {
  return SVG_C - y * SVG_R * radius;
}

function buildStaticGlobe() {
  // Pontos de terra, agrupados por brilho (centro mais claro, borda mais suave)
  const bins: string[][] = [[], [], []];
  const step = 2.4;
  for (let lat = -78; lat <= 84; lat += step) {
    const lonStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (!isLand(lat, lon)) continue;
      const p = projectStatic(lat, lon);
      if (p.z <= 0.03) continue;
      const bin = p.z > 0.55 ? 0 : p.z > 0.25 ? 1 : 2;
      bins[bin].push(`M${svgX(p.x).toFixed(1)} ${svgY(p.y).toFixed(1)}h0`);
    }
  }

  // Arcos entre centros financeiros (grande círculo elevado acima da superfície)
  const arcs: string[] = [];
  for (const [a, b] of CORRIDORS) {
    const hubA = FINANCIAL_HUBS[a];
    const hubB = FINANCIAL_HUBS[b];
    const uA = projectStatic(hubA.lat, hubA.lon);
    const uB = projectStatic(hubB.lat, hubB.lon);
    const dot = Math.min(1, Math.max(-1, uA.x * uB.x + uA.y * uB.y + uA.z * uB.z));
    const omega = Math.acos(dot);
    const sinOmega = Math.sin(omega);
    if (sinOmega < 1e-4) continue;
    const peak = 0.04 + (omega / Math.PI) * 0.16;
    let d = '';
    let drawing = false;
    const segments = 48;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const wA = Math.sin((1 - t) * omega) / sinOmega;
      const wB = Math.sin(t * omega) / sinOmega;
      const dx = uA.x * wA + uB.x * wB;
      const dy = uA.y * wA + uB.y * wB;
      const dz = uA.z * wA + uB.z * wB;
      const len = Math.hypot(dx, dy, dz) || 1;
      const alt = 1.005 + peak * Math.sin(Math.PI * t);
      if (dz / len <= 0.04) {
        drawing = false;
        continue;
      }
      const px = svgX(dx / len, alt).toFixed(1);
      const py = svgY(dy / len, alt).toFixed(1);
      d += `${drawing ? 'L' : 'M'}${px} ${py}`;
      drawing = true;
    }
    if (d) arcs.push(d);
  }

  const hubs = FINANCIAL_HUBS.map((h) => {
    const p = projectStatic(h.lat, h.lon);
    return { x: svgX(p.x), y: svgY(p.y), visible: p.z > 0.04, primary: Boolean(h.primary) };
  }).filter((h) => h.visible);

  return { bins: bins.map((b) => b.join('')), arcs, hubs };
}

/** Imagem vetorial do globo para navegadores sem WebGL (mesmos continentes, centros e rotas do globo 3D). */
function StaticGlobe() {
  const { bins, arcs, hubs } = useMemo(buildStaticGlobe, []);

  return (
    <svg
      viewBox="0 0 1000 1000"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="f4-static-globe-fill" cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#13213B" />
          <stop offset="60%" stopColor="#0B1426" />
          <stop offset="100%" stopColor="#070B14" />
        </radialGradient>
        <radialGradient id="f4-static-globe-halo" cx="50%" cy="50%" r="50%">
          <stop offset="86%" stopColor="#C9A86A" stopOpacity="0" />
          <stop offset="94%" stopColor="#C9A86A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#C9A86A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={SVG_C} cy={SVG_C} r={SVG_R * 1.12} fill="url(#f4-static-globe-halo)" />
      <circle cx={SVG_C} cy={SVG_C} r={SVG_R} fill="url(#f4-static-globe-fill)" stroke="#C9A86A" strokeOpacity="0.28" strokeWidth="1.5" />
      <g fill="none" strokeLinecap="round">
        <path d={bins[2]} stroke="#C9A86A" strokeOpacity="0.28" strokeWidth="3" />
        <path d={bins[1]} stroke="#C9A86A" strokeOpacity="0.5" strokeWidth="3.4" />
        <path d={bins[0]} stroke="#E3CCA0" strokeOpacity="0.78" strokeWidth="3.8" />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {arcs.map((d, i) => (
          <path key={i} d={d} stroke="#C9A86A" strokeOpacity="0.55" strokeWidth="1.6" />
        ))}
      </g>
      <g>
        {hubs.map((h, i) => (
          <g key={i}>
            <circle cx={h.x} cy={h.y} r={h.primary ? 12 : 8} fill="#C9A86A" fillOpacity="0.18" />
            <circle cx={h.x} cy={h.y} r={h.primary ? 5 : 3.4} fill="#E3CCA0" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Verifica se o navegador consegue criar um contexto WebGL antes de montar o globo. */
function hasWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') || probe.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Evita que uma falha do globo 3D derrube a página inteira: sem o globo, o restante do site continua funcionando. */
class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function HeroScene({ still = false }: { still?: boolean }) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  if (supported === null) return null;
  if (!supported) return <StaticGlobe />;

  return (
    <SceneBoundary fallback={<StaticGlobe />}>
      <Canvas
        camera={{ position: [0, 0, 6.55], fov: 45 }}
        dpr={[1, 1.85]}
        gl={{ alpha: true, antialias: true }}
        aria-hidden
      >
        <Globe still={still} />
      </Canvas>
    </SceneBoundary>
  );
}
