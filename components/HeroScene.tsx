'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const R = 2.1;
const ll = (lat: number, lon: number, r = R) => {
  const phi = ((90 - lat) * Math.PI) / 180, th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};
// São Paulo, Nova York, Londres, Zurique, Cingapura, Dubai, Hong Kong, Jacarta
const CITIES: [number, number][] = [[-23.55, -46.63], [40.71, -74.0], [51.5, -0.12], [47.37, 8.54], [1.35, 103.8], [25.2, 55.27], [22.3, 114.17], [-6.2, 106.8]];
const LINKS: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 2], [3, 4], [3, 5], [5, 4], [4, 7], [2, 3], [6, 3], [1, 3]];

function Pulse({ curve, offset, speed }: { curve: THREE.QuadraticBezierCurve3; offset: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => { ref.current?.position.copy(curve.getPoint((clock.elapsedTime * speed + offset) % 1)); });
  return <mesh ref={ref}><sphereGeometry args={[0.055, 10, 10]} /><meshBasicMaterial color="#F1DDB4" /></mesh>;
}

function Globe({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pts = useMemo(() => {
    const n = 2200, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      a.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
    }
    return a;
  }, []);
  const arcs = useMemo(() => LINKS.map(([i, j]) => {
    const a = ll(...CITIES[i]), b = ll(...CITIES[j]);
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R * 1.5);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(56)), new THREE.LineBasicMaterial({ color: '#C9A86A', transparent: true, opacity: 0.45 }));
    return { curve, line };
  }), []);

  useFrame((s, dt) => {
    if (still) return;
    const g = group.current; if (!g) return;
    g.rotation.y += dt * 0.14;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.3 + s.pointer.y * 0.22, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, s.pointer.x * 0.25, 0.04);
    if (ring.current) ring.current.rotation.z += dt * 0.2;
  });

  return (
    <group ref={group} rotation={[0.3, 0, 0.12]}>
      <mesh renderOrder={0}><sphereGeometry args={[R * 0.96, 48, 48]} /><meshBasicMaterial color="#09101f" transparent opacity={0.85} /></mesh>
      <points renderOrder={1}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[pts, 3]} /></bufferGeometry>
        <pointsMaterial size={0.032} color="#cbd5e1" transparent opacity={0.85} sizeAttenuation depthWrite={false} />
      </points>
      {arcs.map((a, i) => <primitive key={i} object={a.line} />)}
      {!still && arcs.map((a, i) => <Pulse key={i} curve={a.curve} offset={i * 0.137} speed={0.11 + (i % 3) * 0.03} />)}
      {CITIES.map(([la, lo], i) => <mesh key={i} position={ll(la, lo)}><sphereGeometry args={[0.055, 12, 12]} /><meshBasicMaterial color="#C9A86A" /></mesh>)}
      <mesh ref={ring} rotation={[Math.PI / 2.3, 0, 0]}><torusGeometry args={[R * 1.28, 0.005, 8, 180]} /><meshBasicMaterial color="#10B981" transparent opacity={0.65} /></mesh>
      <mesh rotation={[Math.PI / 1.8, 0.4, 0]}><torusGeometry args={[R * 1.45, 0.0035, 8, 180]} /><meshBasicMaterial color="#C9A86A" transparent opacity={0.4} /></mesh>
    </group>
  );
}

export default function HeroScene({ still = false }: { still?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6.6], fov: 45 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }} aria-hidden>
      <Globe still={still} />
    </Canvas>
  );
}
