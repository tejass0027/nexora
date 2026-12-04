"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

export type SceneVariant = "bridge" | "crystals" | "helix" | "wave" | "rings" | "gears" | "constellation";

const AZURE = "#5b9bf0";
const AZURE_LIGHT = "#b5d3fa";
const AZURE_DEEP = "#2f6cb8";

/* ───────────────────────── shared ───────────────────────── */

/** Tilts its children toward the pointer and (optionally) spins them slowly. */
function Rig({ children, spin = 0.12, reduce }: { children: ReactNode; spin?: number; reduce: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    if (!reduce) g.rotation.y += delta * spin;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.25, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, state.pointer.x * 0.25, 0.04);
  });
  return <group ref={ref}>{children}</group>;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 5]} intensity={60} color="#ffffff" />
      <pointLight position={[-5, -2, 2]} intensity={50} color={AZURE} />
      <pointLight position={[0, -4, -3]} intensity={30} color={AZURE_DEEP} />
    </>
  );
}

/** Soft round glow texture, generated once. */
let glowTexture: THREE.CanvasTexture | null = null;
function getGlowTexture() {
  if (glowTexture) return glowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  glowTexture = new THREE.CanvasTexture(c);
  return glowTexture;
}

/** Glowing orb: lit core plus a soft breathing halo sprite. */
function Orb({ position, size = 0.2, color = AZURE, phase = 0, reduce }: {
  position: [number, number, number];
  size?: number;
  color?: string;
  phase?: number;
  reduce: boolean;
}) {
  const halo = useRef<THREE.Sprite>(null);
  const map = useMemo(() => getGlowTexture(), []);
  useFrame(({ clock }) => {
    if (!halo.current) return;
    const t = reduce ? 0.5 : (Math.sin(clock.elapsedTime * 1.8 + phase) + 1) / 2;
    halo.current.scale.setScalar(size * (3.4 + t * 1.6));
    (halo.current.material as THREE.SpriteMaterial).opacity = 0.45 + (1 - t) * 0.3;
  });
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial color={AZURE_LIGHT} emissive={color} emissiveIntensity={1.2} roughness={0.25} />
      </mesh>
      <sprite ref={halo}>
        <spriteMaterial map={map} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

/* ───────────────────────── 1. bridge (About) ───────────────────────── */

function FlowParticles({ curve, count, speed, reduce }: {
  curve: THREE.Curve<THREE.Vector3>;
  count: number;
  speed: number;
  reduce: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const offsets = useMemo(() => Array.from({ length: count }, (_, i) => i / count), [count]);
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const p = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const t = reduce ? 0 : clock.elapsedTime * speed;
    offsets.forEach((o, i) => {
      curve.getPointAt((o + t) % 1, p);
      positions.set([p.x, p.y, p.z], i * 3);
    });
    if (ref.current) ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} color={AZURE_LIGHT} transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function BridgeScene({ reduce }: { reduce: boolean }) {
  const nodes = useMemo(
    () => [new THREE.Vector3(-1.9, -0.9, 0), new THREE.Vector3(0, 1.7, -0.4), new THREE.Vector3(1.9, -0.9, 0.2)],
    [],
  );
  const curves = useMemo(
    () =>
      nodes.map((a, i) => {
        const b = nodes[(i + 1) % nodes.length];
        const mid = a.clone().add(b).multiplyScalar(0.5);
        mid.add(mid.clone().normalize().multiplyScalar(0.9)).setZ(0.8);
        return new THREE.QuadraticBezierCurve3(a, mid, b);
      }),
    [nodes],
  );
  return (
    <Rig reduce={reduce} spin={0.15}>
      {curves.map((c, i) => (
        <group key={i}>
          <mesh>
            <tubeGeometry args={[c, 64, 0.012, 8, false]} />
            <meshBasicMaterial color={AZURE} transparent opacity={0.5} />
          </mesh>
          <FlowParticles curve={c} count={14} speed={0.12 + i * 0.03} reduce={reduce} />
        </group>
      ))}
      {nodes.map((n, i) => (
        <Float key={i} speed={reduce ? 0 : 2} floatIntensity={0.4} rotationIntensity={0}>
          <Orb position={[n.x, n.y, n.z]} size={0.24} phase={i * 2} reduce={reduce} color={i === 1 ? AZURE_LIGHT : AZURE} />
        </Float>
      ))}
      {/* Central hub */}
      <mesh>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#0f2247" emissive={AZURE_DEEP} emissiveIntensity={0.6} metalness={0.6} roughness={0.25} flatShading />
      </mesh>
      <mesh scale={1.02}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshBasicMaterial color={AZURE_LIGHT} wireframe transparent opacity={0.45} />
      </mesh>
    </Rig>
  );
}

/* ───────────────────────── 2. crystals (Services) ───────────────────────── */

function CrystalsScene({ reduce }: { reduce: boolean }) {
  const ring = useRef<THREE.Group>(null);
  const geometries = useMemo(
    () => [
      new THREE.IcosahedronGeometry(0.42, 0),
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.DodecahedronGeometry(0.4, 0),
      new THREE.TetrahedronGeometry(0.5, 0),
      new THREE.TorusGeometry(0.32, 0.12, 16, 40),
      new THREE.BoxGeometry(0.55, 0.55, 0.55),
    ],
    [],
  );
  useFrame((_, delta) => {
    if (ring.current && !reduce) ring.current.rotation.y += delta * 0.25;
  });
  return (
    <Rig reduce={reduce} spin={0}>
      <group rotation={[0.35, 0, 0.12]}>
        <group ref={ring}>
          {geometries.map((g, i) => {
            const a = (i / geometries.length) * Math.PI * 2;
            return (
              <Float key={i} speed={reduce ? 0 : 2.4} rotationIntensity={reduce ? 0 : 1.6} floatIntensity={0.6}>
                <group position={[Math.cos(a) * 1.75, Math.sin(a * 2) * 0.25, Math.sin(a) * 1.75]}>
                  <mesh geometry={g}>
                    <meshPhysicalMaterial
                      color="#1f4f8f"
                      metalness={0.35}
                      roughness={0.12}
                      clearcoat={1}
                      emissive={AZURE_DEEP}
                      emissiveIntensity={0.35}
                      flatShading
                    />
                  </mesh>
                  <mesh geometry={g} scale={1.04}>
                    <meshBasicMaterial color={AZURE_LIGHT} wireframe transparent opacity={0.35} />
                  </mesh>
                </group>
              </Float>
            );
          })}
        </group>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.75, 0.006, 8, 160]} />
          <meshBasicMaterial color={AZURE} transparent opacity={0.4} />
        </mesh>
      </group>
      <Orb position={[0, 0, 0]} size={0.22} color={AZURE_LIGHT} reduce={reduce} />
    </Rig>
  );
}

/* ───────────────────────── 3. helix (How It Works) ───────────────────────── */

function HelixScene({ reduce }: { reduce: boolean }) {
  const strand = useMemo(() => {
    const pts: number[] = [];
    const rungs: number[] = [];
    const turns = 2.2;
    const n = 120;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const y = (t - 0.5) * 4.4;
      const a = t * Math.PI * 2 * turns;
      pts.push(Math.cos(a) * 1.1, y, Math.sin(a) * 1.1);
      pts.push(Math.cos(a + Math.PI) * 1.1, y, Math.sin(a + Math.PI) * 1.1);
      if (i % 6 === 0) {
        rungs.push(Math.cos(a) * 1.1, y, Math.sin(a) * 1.1, Math.cos(a + Math.PI) * 1.1, y, Math.sin(a + Math.PI) * 1.1);
      }
    }
    return { pts: new Float32Array(pts), rungs: new Float32Array(rungs) };
  }, []);
  const steps = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const t = (i + 0.5) / 6;
        const a = t * Math.PI * 2 * 2.2;
        return [Math.cos(a) * 1.1, (t - 0.5) * 4.4, Math.sin(a) * 1.1] as [number, number, number];
      }),
    [],
  );
  return (
    <Rig reduce={reduce} spin={0.35}>
      <group rotation={[0, 0, 0.35]}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[strand.pts, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.06} color={AZURE_LIGHT} transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[strand.rungs, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={AZURE} transparent opacity={0.35} />
        </lineSegments>
        {steps.map((p, i) => (
          <Orb key={i} position={p} size={0.13} phase={i} reduce={reduce} />
        ))}
      </group>
    </Rig>
  );
}

/* ───────────────────────── 4. wave (Students / forms) ───────────────────────── */

function WaveScene({ reduce, dense }: { reduce: boolean; dense: boolean }) {
  const side = dense ? 80 : 48;
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(AZURE_LIGHT) } },
        vertexShader: /* glsl */ `
          uniform float uTime;
          varying float vH;
          void main() {
            vec3 p = position;
            float h = sin(p.x * 0.9 + uTime) * 0.35 + cos(p.z * 1.1 + uTime * 0.8) * 0.3
                    + sin((p.x + p.z) * 0.5 + uTime * 0.6) * 0.25;
            p.y += h;
            vH = h;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = (2.2 + h * 2.0) * (6.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          varying float vH;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float a = smoothstep(0.5, 0.0, d) * (0.45 + vH * 0.9);
            gl_FragColor = vec4(mix(vec3(0.18, 0.42, 0.72), uColor, 0.5 + vH), a);
          }`,
      }),
    [],
  );
  const positions = useMemo(() => {
    const arr = new Float32Array(side * side * 3);
    let k = 0;
    for (let i = 0; i < side; i++)
      for (let j = 0; j < side; j++) {
        arr[k++] = (i / (side - 1) - 0.5) * 9;
        arr[k++] = 0;
        arr[k++] = (j / (side - 1) - 0.5) * 9;
      }
    return arr;
  }, [side]);
  // Drive the shader clock through a ref to the rendered points.
  const pointsRef = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    const mat = pointsRef.current?.material as THREE.ShaderMaterial | undefined;
    if (mat && !reduce) mat.uniforms.uTime.value += delta * 0.8;
  });
  return (
    <Rig reduce={reduce} spin={0.04}>
      <group rotation={[0.45, 0, 0]} position={[0, -0.4, 0]}>
        <points ref={pointsRef} material={material}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
        </points>
      </group>
      <Float speed={reduce ? 0 : 2} floatIntensity={0.8}>
        <Orb position={[0.6, 1.1, 0.5]} size={0.2} color={AZURE_LIGHT} reduce={reduce} />
      </Float>
    </Rig>
  );
}

/* ───────────────────────── 5. rings (Colleges) ───────────────────────── */

function RingsScene({ reduce }: { reduce: boolean }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const rings = [
    { r: 1.9, tube: 0.05, speed: [0.3, 0.2, 0] },
    { r: 1.5, tube: 0.06, speed: [-0.2, 0.35, 0.1] },
    { r: 1.1, tube: 0.07, speed: [0.4, -0.25, 0.2] },
  ];
  useFrame((_, delta) => {
    if (reduce) return;
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.x += delta * rings[i].speed[0];
      m.rotation.y += delta * rings[i].speed[1];
      m.rotation.z += delta * rings[i].speed[2];
    });
  });
  return (
    <Rig reduce={reduce} spin={0.05}>
      {rings.map((ring, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} rotation={[i * 0.9, i * 0.6, 0]}>
          <torusGeometry args={[ring.r, ring.tube, 32, 180]} />
          <meshPhysicalMaterial
            color={i === 1 ? "#dbe6f5" : "#1f4f8f"}
            metalness={0.9}
            roughness={0.18}
            clearcoat={1}
            emissive={AZURE_DEEP}
            emissiveIntensity={i === 1 ? 0.1 : 0.4}
          />
        </mesh>
      ))}
      <Orb position={[0, 0, 0]} size={0.3} color={AZURE_LIGHT} reduce={reduce} />
    </Rig>
  );
}

/* ───────────────────────── 6. gears (Industry) ───────────────────────── */

function gearGeometry(teeth: number, outer: number, inner: number, hole: number) {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [inner, a],
      [outer, a + step * 0.15],
      [outer, a + step * 0.45],
      [inner, a + step * 0.6],
    ];
    pts.forEach(([r, ang], j) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.absarc(0, 0, inner, a + step * 0.6, a + step, false);
  }
  const holePath = new THREE.Path();
  holePath.absarc(0, 0, hole, 0, Math.PI * 2, true);
  shape.holes.push(holePath);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
  geo.center();
  return geo;
}

function GearsScene({ reduce }: { reduce: boolean }) {
  const big = useMemo(() => gearGeometry(16, 1.3, 1.1, 0.35), []);
  const small = useMemo(() => gearGeometry(10, 0.85, 0.66, 0.22), []);
  const tiny = useMemo(() => gearGeometry(8, 0.6, 0.45, 0.16), []);
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (reduce) return;
    const s = delta * 0.5;
    if (a.current) a.current.rotation.z += s;
    if (b.current) b.current.rotation.z -= s * (16 / 10);
    if (c.current) c.current.rotation.z -= s * (16 / 8);
  });
  const steel = (
    <meshPhysicalMaterial color="#c9d6e8" metalness={0.95} roughness={0.22} clearcoat={0.6} emissive={AZURE_DEEP} emissiveIntensity={0.08} />
  );
  const blue = (
    <meshPhysicalMaterial color="#2f6cb8" metalness={0.8} roughness={0.25} clearcoat={1} emissive={AZURE_DEEP} emissiveIntensity={0.35} />
  );
  return (
    <Rig reduce={reduce} spin={0} >
      <group rotation={[-0.35, 0.5, 0]}>
        <mesh ref={a} geometry={big} position={[-0.7, 0.2, 0]}>
          {blue}
        </mesh>
        <mesh ref={b} geometry={small} position={[1.32, 0.55, 0]} rotation={[0, 0, 0.16]}>
          {steel}
        </mesh>
        <mesh ref={c} geometry={tiny} position={[-0.2, -1.62, 0]} rotation={[0, 0, 0.2]}>
          {steel}
        </mesh>
      </group>
      <Orb position={[-0.7, 0.2, 0.5]} size={0.12} color={AZURE_LIGHT} reduce={reduce} />
    </Rig>
  );
}

/* ───────────────────────── 7. constellation (Internships) ───────────────────────── */

/** Small deterministic random generator (mulberry32), so renders are repeatable. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ConstellationScene({ reduce, dense }: { reduce: boolean; dense: boolean }) {
  const count = dense ? 140 : 80;
  const { points, lines } = useMemo(() => {
    const rand = seeded(7);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      // Uniform direction on a sphere, then a random radius.
      const u = rand() * 2 - 1;
      const theta = rand() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const v = new THREE.Vector3(r * Math.cos(theta), u, r * Math.sin(theta)).multiplyScalar(1.2 + rand() * 1.6);
      v.y *= 0.75;
      pts.push(v);
    }
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) < 0.75) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    const flat = new Float32Array(pts.flatMap((p) => p.toArray()));
    return { points: flat, lines: new Float32Array(seg) };
  }, [count]);
  return (
    <Rig reduce={reduce} spin={0.08}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.07} color={AZURE_LIGHT} transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={AZURE} transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      {[[1.4, 0.6, 0.8], [-1.6, -0.4, 0.4], [0.3, -1.1, 1.2], [-0.5, 1.2, -0.6]].map((p, i) => (
        <Orb key={i} position={p as [number, number, number]} size={0.11} phase={i * 1.3} reduce={reduce} />
      ))}
    </Rig>
  );
}

/* ───────────────────────── canvas ───────────────────────── */

const cameraZ: Record<SceneVariant, number> = {
  bridge: 8.6,
  crystals: 8.6,
  helix: 8.2,
  wave: 6.4,
  rings: 7.8,
  gears: 7.8,
  constellation: 8,
};

export default function PageScene({ variant, className }: { variant: SceneVariant; className?: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [dense, setDense] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduce(mq.matches);
      setDense(window.innerWidth >= 768);
    };
    update();
    mq.addEventListener("change", update);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px" });
    if (wrapper.current) io.observe(wrapper.current);
    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
    };
  }, []);

  const scene = {
    bridge: <BridgeScene reduce={reduce} />,
    crystals: <CrystalsScene reduce={reduce} />,
    helix: <HelixScene reduce={reduce} />,
    wave: <WaveScene reduce={reduce} dense={dense} />,
    rings: <RingsScene reduce={reduce} />,
    gears: <GearsScene reduce={reduce} />,
    constellation: <ConstellationScene reduce={reduce} dense={dense} />,
  }[variant];

  return (
    <div ref={wrapper} className={className} aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, cameraZ[variant]], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Lights />
        {scene}
      </Canvas>
    </div>
  );
}
